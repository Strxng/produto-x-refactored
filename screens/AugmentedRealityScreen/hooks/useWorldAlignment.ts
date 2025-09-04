import { useCallback, useRef, useState } from "react";
import { ICameraTransform } from "@/interfaces/CameraTransform";
import { Position } from "@/types/position";

function normalizeAngle(a: number) {
  let x = ((a + 180) % 360 + 360) % 360; // [0..360)
  if (x > 180) x -= 360; // [-180..180)
  return x;
}

function subEuler(current: Position, desired: Position) {
  return [
    normalizeAngle(current[0] - desired[0]),
    normalizeAngle(current[1] - desired[1]),
    normalizeAngle(current[2] - desired[2]),
  ] as Position;
}

const deg2rad = (d: number) => (d * Math.PI) / 180;

/**
 * Aplica rotação Euler (pitch,x -> yaw,y -> roll,z) a um vetor.
 * Esta ordem casa com o que o Viro expõe em rotation [pitch, yaw, roll].
 */
function rotateVecEuler(rotDeg: Position, v: Position): Position {
  const [pitch, yaw, roll] = rotDeg.map(deg2rad) as Position;

  // Rx
  const v1x = v[0];
  const v1y = v[1] * Math.cos(pitch) - v[2] * Math.sin(pitch);
  const v1z = v[1] * Math.sin(pitch) + v[2] * Math.cos(pitch);

  // Ry
  const v2x = v1z * Math.sin(yaw) + v1x * Math.cos(yaw);
  const v2y = v1y;
  const v2z = v1z * Math.cos(yaw) - v1x * Math.sin(yaw);

  // Rz
  const v3x = v2x * Math.cos(roll) - v2y * Math.sin(roll);
  const v3y = v2x * Math.sin(roll) + v2y * Math.cos(roll);
  const v3z = v2z;

  return [v3x, v3y, v3z];
}

/** Inversa da rotação Euler acima (equivalente a usar [-pitch, -yaw, -roll]). */
function inverseRotateVecEuler(rotDeg: Position, v: Position): Position {
  return rotateVecEuler([-rotDeg[0], -rotDeg[1], -rotDeg[2]], v);
}

/**
 * Hook que alinha o "mundo AR" de acordo com uma pose inicial desejada (vinda do QR)
 * e também expõe a posição atual do usuário no frame do QR.
 *
 * Retornos:
 *  - worldRef: ref para o <ViroNode> pai (onde aplicamos os offsets)
 *  - onCameraTransformUpdate: passe ao <ViroARScene>
 *  - userPosition: [x,y,z] do usuário no frame do QR (metros). null antes do alinhamento.
 */
export function useWorldAlignment(desiredPose: ICameraTransform) {
  const worldRef = useRef<any>(null);
  const [aligned, setAligned] = useState(false);

  // offsets realmente aplicados no nó "world"
  const [worldOffsetPos, setWorldOffsetPos] = useState<Position>([0, 0, 0]);
  const [worldOffsetRot, setWorldOffsetRot] = useState<Position>([0, 0, 0]);

  // posição do usuário no frame do QR (atualizada após o alinhamento)
  const [userPosition, setUserPosition] = useState<Position | null>(null);

  const onCameraTransformUpdate = useCallback((ev: any) => {
    const currentPos = ev?.cameraTransform?.position as Position | undefined;
    const currentRot = ev?.cameraTransform?.rotation as Position | undefined;
    if (!currentPos) return;

    // 1) Alinha o "mundo" uma única vez
    if (!aligned) {
      const offsetPos: Position = [
        currentPos[0] - desiredPose.position[0],
        currentPos[1] - desiredPose.position[1],
        currentPos[2] - desiredPose.position[2],
      ];

      let offsetRot: Position = [0, 0, 0];
      if (desiredPose.rotation && currentRot) {
        offsetRot = subEuler(currentRot as Position, desiredPose.rotation as Position);
      }

      worldRef.current?.setNativeProps?.({
        position: offsetPos,
        rotation: offsetRot,
      });

      setWorldOffsetPos(offsetPos);
      setWorldOffsetRot(offsetRot);
      setAligned(true);
      // não dá return aqui: já podemos calcular a posição do usuário neste frame usando os offsets aplicados
    }

    // 2) Converte pose da câmera do frame nativo (N) para o frame do QR (Q):
    //    p_Q = R_W^{-1} * (p_N - t_W)
    if (aligned) {
      const pNminusT: Position = [
        currentPos[0] - worldOffsetPos[0],
        currentPos[1] - worldOffsetPos[1],
        currentPos[2] - worldOffsetPos[2],
      ];
      const pQ = inverseRotateVecEuler(worldOffsetRot, pNminusT);
      setUserPosition(pQ);
    }
  }, [aligned, desiredPose.position, desiredPose.rotation, worldOffsetPos, worldOffsetRot]);

  return { worldRef, onCameraTransformUpdate, userPosition };
}
