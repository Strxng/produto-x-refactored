import { useCallback, useRef, useState } from "react";
import { ICameraTransform } from "@/interfaces/CameraTransform";

type Vec3 = [number, number, number];
type Mat3 = [number, number, number, number, number, number, number, number, number];

const d2r = (d: number) => (d * Math.PI) / 180;
const r2d = (r: number) => (r * 180) / Math.PI;

/**
 * Convenção **PYR** (pitch, yaw, roll) == (X, Y, Z)
 * Matriz de rotação composta como: R = Rz(roll) · Ry(yaw) · Rx(pitch)
 * (aplica primeiro Rx, depois Ry, depois Rz)
 */
function pyrToMat([pitch, yaw, roll]: Vec3): Mat3 {
  const p = d2r(pitch), y = d2r(yaw), r = d2r(roll);
  const cp = Math.cos(p), sp = Math.sin(p);
  const cy = Math.cos(y), sy = Math.sin(y);
  const cr = Math.cos(r), sr = Math.sin(r);

  // Rx(p)
  // Ry(y)
  // Rz(r)  → R = Rz * Ry * Rx
  const R00 = cr * cy;
  const R01 = cr * sy * sp - sr * cp;
  const R02 = cr * sy * cp + sr * sp;

  const R10 = sr * cy;
  const R11 = sr * sy * sp + cr * cp;
  const R12 = sr * sy * cp - cr * sp;

  const R20 = -sy;
  const R21 = cy * sp;
  const R22 = cy * cp;

  return [R00, R01, R02, R10, R11, R12, R20, R21, R22];
}

function matT(R: Mat3): Mat3 {
  return [R[0], R[3], R[6], R[1], R[4], R[7], R[2], R[5], R[8]];
}

function matMul(A: Mat3, B: Mat3): Mat3 {
  return [
    A[0] * B[0] + A[1] * B[3] + A[2] * B[6],
    A[0] * B[1] + A[1] * B[4] + A[2] * B[7],
    A[0] * B[2] + A[1] * B[5] + A[2] * B[8],

    A[3] * B[0] + A[4] * B[3] + A[5] * B[6],
    A[3] * B[1] + A[4] * B[4] + A[5] * B[7],
    A[3] * B[2] + A[4] * B[5] + A[5] * B[8],

    A[6] * B[0] + A[7] * B[3] + A[8] * B[6],
    A[6] * B[1] + A[7] * B[4] + A[8] * B[7],
    A[6] * B[2] + A[7] * B[5] + A[8] * B[8],
  ];
}

function matVec(R: Mat3, v: Vec3): Vec3 {
  return [
    R[0] * v[0] + R[1] * v[1] + R[2] * v[2],
    R[3] * v[0] + R[4] * v[1] + R[5] * v[2],
    R[6] * v[0] + R[7] * v[1] + R[8] * v[2],
  ];
}

/** Converte matriz → PYR, consistente com R = Rz · Ry · Rx */
function matToPYR(R: Mat3): Vec3 {
  // Derivação para essa fatoração:
  // pitch = atan2(-R21, R22)
  // yaw   = asin(-R20)
  // roll  = atan2(-R10, R00)
  const pitch = Math.atan2(-R[7], R[8]);
  const yaw = Math.asin(-R[6]);
  const roll = Math.atan2(-R[3], R[0]);
  return [r2d(pitch), r2d(yaw), r2d(roll)];
}

/**
 * Hook: alinha o mundo com base na pose desejada da CÂMERA (em **PYR**) e retorna userPosition (no frame desejado).
 * desiredPose: { position: [x,y,z], rotation: [pitch,yaw,roll] }
 */
export function useWorldAlignment(desiredPose: ICameraTransform) {
  const worldRef = useRef<any>(null);
  const [aligned, setAligned] = useState(false);

  const [worldOffsetPos, setWorldOffsetPos] = useState<Vec3>([0, 0, 0]);
  const [worldOffsetRot, setWorldOffsetRot] = useState<Vec3>([0, 0, 0]); // PYR
  const [userPosition, setUserPosition] = useState<Vec3 | null>(null);

  const onCameraTransformUpdate = useCallback((ev: any) => {
    const pN = ev?.cameraTransform?.position as Vec3 | undefined;
    const pyrN = ev?.cameraTransform?.rotation as Vec3 | undefined; // [pitch,yaw,roll]
    if (!pN) return;

    if (!aligned) {
      // Pose desejada da CÂMERA (vinda do QR já em **PYR**):
      const pD = desiredPose.position as Vec3;
      const RD = pyrToMat((desiredPose.rotation ?? [0, 0, 0]) as Vec3);

      // Pose atual da CÂMERA no frame AR
      const RN = pyrN ? pyrToMat(pyrN) : pyrToMat([0, 0, 0]);

      // Alinhamento rígido: Rw = Rn * RD^T ; tw = pN - Rw * pD
      const RW = matMul(RN, matT(RD));
      const RWpD = matVec(RW, pD);
      const tW: Vec3 = [pN[0] - RWpD[0], pN[1] - RWpD[1], pN[2] - RWpD[2]];

      const pyrW = matToPYR(RW);

      worldRef.current?.setNativeProps?.({ position: tW, rotation: pyrW });
      setWorldOffsetPos(tW);
      setWorldOffsetRot(pyrW);
      setAligned(true);
      // segue para calcular userPosition já no primeiro frame
    }

    // p_user (no frame desejado) = RW^T * (pN - tW)
    const pNminusT: Vec3 = [
      pN[0] - worldOffsetPos[0],
      pN[1] - worldOffsetPos[1],
      pN[2] - worldOffsetPos[2],
    ];
    const RW = pyrToMat(worldOffsetRot);
    const pQ = matVec(matT(RW), pNminusT);
    setUserPosition(pQ);
  }, [aligned, desiredPose.position, desiredPose.rotation, worldOffsetPos, worldOffsetRot]);

  return { worldRef, onCameraTransformUpdate, userPosition };
}
