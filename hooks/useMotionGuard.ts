// useMotionGuard.ts
import { useEffect, useRef, useState, useCallback } from "react";
import { DeviceMotion } from "expo-sensors";

type Props = { enabled: boolean; onExcessiveMotion?: () => void };

export function useMotionGuard({ enabled, onExcessiveMotion }: Props) {
  const ROT_THRESH_DEG_S = 25;   // antes 120 — agora quase imóvel
  const ACCEL_THRESH_MS2 = 0.3;  // ~0.03 g — tremidinha já conta

  const WINDOW_MS = 250;         // janela curtíssima
  const MIN_BREACH_SAMPLES = 2;  // 2 amostras já disparam
  const INTERVAL_MS = 33;        // ~30 Hz
  const GRACE_MS = 700;          // um pouco de folga ao habilitar

  // filtro passa-baixa (quanto menor, mais suave)
  const LPF_ALPHA = 0.2;

  const [isMoving, setIsMoving] = useState(false);

  const startedAtRef = useRef<number | null>(null);
  const subRef = useRef<{ remove: () => void } | null>(null);
  const bufferRef = useRef<{ t: number; breached: boolean }[]>([]);
  const firedRef = useRef(false);
  const tickingRef = useRef(false);

  // estados do filtro
  const aMagFiltRef = useRef(0);
  const rMagFiltRef = useRef(0);

  const cleanup = useCallback(() => {
    subRef.current?.remove?.();
    subRef.current = null;
    bufferRef.current = [];
    setIsMoving(false);
    firedRef.current = false;
    startedAtRef.current = null;
    aMagFiltRef.current = 0;
    rMagFiltRef.current = 0;
  }, []);

  const evaluate = useCallback(() => {
    const now = Date.now();
    bufferRef.current = bufferRef.current.filter((s) => now - s.t <= WINDOW_MS);
    const breaches = bufferRef.current.reduce((acc, s) => acc + (s.breached ? 1 : 0), 0);
    const moving = breaches >= MIN_BREACH_SAMPLES;
    setIsMoving(moving);
    if (moving && !firedRef.current) {
      firedRef.current = true;
      onExcessiveMotion?.();
    }
  }, [onExcessiveMotion]);

  const handleMotion = useCallback((data: any) => {
    const now = Date.now();

    // throttle simples para ~INTERVAL_MS
    if (tickingRef.current) return;
    tickingRef.current = true;
    setTimeout(() => (tickingRef.current = false), INTERVAL_MS);

    // grace period após habilitar
    if (startedAtRef.current && now - startedAtRef.current < GRACE_MS) return;

    const { acceleration, rotationRate } = data ?? {};
    const ax = acceleration?.x ?? 0, ay = acceleration?.y ?? 0, az = acceleration?.z ?? 0;
    const aMag = Math.hypot(ax, ay, az); // m/s²

    const rx = rotationRate?.alpha ?? 0, ry = rotationRate?.beta ?? 0, rz = rotationRate?.gamma ?? 0;
    const rMag = Math.hypot(rx, ry, rz); // °/s

    // —— filtro passa-baixa para reduzir jitter —— //
    aMagFiltRef.current = LPF_ALPHA * aMag + (1 - LPF_ALPHA) * aMagFiltRef.current;
    rMagFiltRef.current = LPF_ALPHA * rMag + (1 - LPF_ALPHA) * rMagFiltRef.current;

    const breached =
      aMagFiltRef.current >= ACCEL_THRESH_MS2 ||
      rMagFiltRef.current >= ROT_THRESH_DEG_S;

    bufferRef.current.push({ t: now, breached });
    evaluate();
  }, [evaluate]);

  useEffect(() => {
    if (!enabled) {
      cleanup();
      return;
    }
    // habilitado: (re)inicia medição
    firedRef.current = false;
    bufferRef.current = [];
    setIsMoving(false);
    startedAtRef.current = Date.now();
    aMagFiltRef.current = 0;
    rMagFiltRef.current = 0;

    DeviceMotion.setUpdateInterval(INTERVAL_MS);
    subRef.current = DeviceMotion.addListener(handleMotion);

    return () => cleanup();
  }, [enabled, handleMotion, cleanup]);

  // se quiser recomeçar a “vigília” sem desabilitar o hook:
  const reset = useCallback(() => {
    bufferRef.current = [];
    setIsMoving(false);
    firedRef.current = false;
    startedAtRef.current = Date.now();
    aMagFiltRef.current = 0;
    rMagFiltRef.current = 0;
  }, []);

  return { isMoving, reset };
}
