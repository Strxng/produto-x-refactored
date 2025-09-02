import { useCallback, useRef, useState } from "react";

import { ICameraTransform } from "@/interfaces/CameraTransform";

function normalizeAngle(a: number) {
  let x = ((a + 180) % 360 + 360) % 360; // [0..360)
  if (x > 180) x -= 360; // [-180..180)
  return x;
}

function subEuler(current: [number, number, number], desired: [number, number, number]) {
  return [
    normalizeAngle(current[0] - desired[0]),
    normalizeAngle(current[1] - desired[1]),
    normalizeAngle(current[2] - desired[2]),
  ] as [number, number, number];
}

/**
 * Hook que alinha o "mundo AR" de acordo com uma pose inicial desejada
 * (vinda do QR Code).
 */
export function useWorldAlignment(desiredPose: ICameraTransform) {
  const worldRef = useRef<any>(null);
  const [aligned, setAligned] = useState(false);

  const onCameraTransformUpdate = useCallback(
    (ev: any) => {
      if (aligned) return;
      const currentPos = ev?.cameraTransform?.position as [number, number, number];
      const currentRot = ev?.cameraTransform?.rotation as [number, number, number];

      if (!currentPos) return;

      // offset de posição
      const offsetPos: [number, number, number] = [
        currentPos[0] - desiredPose.position[0],
        currentPos[1] - desiredPose.position[1],
        currentPos[2] - desiredPose.position[2],
      ];

      const props: any = { position: offsetPos };

      // offset de rotação (se houver)
      if (desiredPose.rotation && currentRot) {
        props.rotation = subEuler(currentRot, desiredPose.rotation);
      }

      worldRef.current?.setNativeProps?.(props);
      setAligned(true);
    },
    [aligned, desiredPose]
  );

  return { worldRef, onCameraTransformUpdate };
}
