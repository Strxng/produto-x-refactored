import { IBeacon } from "@/interfaces/Beacon";
import { useCallback, useEffect, useRef, useState } from "react";
import { BLEService } from "@/configs/bleManager";

export const useBeaconsObserver = () => {
  const [amostras, setAmostras] = useState<IBeacon[]>([]);

  const startedAtRef = useRef<number | null>(null);

  const startMonitoring = useCallback(() => {
    setAmostras([]);
    startedAtRef.current = Date.now();

    BLEService.startScan((beacon: IBeacon) => {
      // CLONE: captura um snapshot imutável desta leitura
      // (evita empilhar a MESMA referência sendo mutada pelo BLEService)
      const snapshot: IBeacon = {
        ...beacon,
        // garanta tipos primitivos materializados (nada de getters dinâmicos)
        distance: Number(beacon.distance),
        rssi: Number(beacon.rssi),
        // útil pra depurar ordem/tempo
        // @ts-ignore
        _ts: Date.now(),
      };

      setAmostras(prev => {
        if (prev.length >= 100) return prev;
        return [...prev, snapshot];
      });
    });
  }, []);

  const stopMonitoring = useCallback(() => {
    BLEService.stopScan();
  }, []);

  const printMetrics = useCallback(() => {
    if (amostras.length === 0) {
      console.warn("[BeaconsObserver] Sem amostras para calcular métricas.");
      return;
    }
    // usa as 100 primeiras distâncias válidas
    const arr = amostras.slice(0, 100)
      .map(a => Number(a.distance))
      .filter(d => Number.isFinite(d));

    const n = arr.length;
    if (n === 0) {
      console.warn("[BeaconsObserver] Nenhuma distância válida encontrada nas amostras.");
      return;
    }

    const sorted = [...arr].sort((a, b) => a - b);
    const sum = sorted.reduce((acc, v) => acc + v, 0);
    const mean = sum / n;
    const median = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
    const min = sorted[0];
    const max = sorted[n - 1];
    const variance = n > 1 ? sorted.reduce((acc, v) => acc + (v - mean) ** 2, 0) / (n - 1) : 0;
    const sd = Math.sqrt(variance);
    const cv = mean !== 0 ? sd / mean : Number.NaN;

    const fmt = (x: number) => (Number.isFinite(x) ? x.toFixed(6) : "NaN");

    console.log("=== Métricas (distância em metros) ===");
    console.log(`N (amostras):     ${n}`);
    console.log(`Média:            ${fmt(mean)}`);
    console.log(`Mediana:          ${fmt(median)}`);
    console.log(`Desvio-padrão:    ${fmt(sd)}`);
    console.log(`Mínimo:           ${fmt(min)}`);
    console.log(`Máximo:           ${fmt(max)}`);
    console.log(`Coef. variação:   ${fmt(cv)} (SD/μ)`);
  }, [amostras]);

  useEffect(() => {
    if (amostras.length >= 100) {
      stopMonitoring();
      printMetrics();
      const end = Date.now();
      const elapsed = startedAtRef.current ? end - startedAtRef.current : 0;
      console.log(`Tempo de coleta:  ${(elapsed / 1000).toFixed(3)} s`);
    }
  }, [amostras.length, stopMonitoring, printMetrics]);

  return { startMonitoring, amostras };
};
