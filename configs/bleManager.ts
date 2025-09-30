import { MappedBeacons } from "./beacons";
import { IBeacon } from "@/interfaces/Beacon";
import { BleManager, ScanMode } from "react-native-ble-plx";

// IDS dos beacons
const BEACONS_IDS = MappedBeacons.map((b) => b.id);
const MEASURE = -64;
const MULTIPLIER = 2.5;

const calculateDistanceRssi = (
  rssi: number,
  measure: number,
  multiplier: number
) => {
  return Math.pow(10, (measure - rssi) / (10 * multiplier));
};

class BLEServiceInstance {
  private authorizedIds: string[];
  private manager: BleManager;

  constructor() {
    this.manager = new BleManager();
    this.authorizedIds = BEACONS_IDS;
  }

  async startScan(callback: (beacon: IBeacon) => void) {
    console.log("chamour")
    await this.manager.startDeviceScan(
      [],
      { scanMode: ScanMode.LowPower, allowDuplicates: true },
      (error, scannedDevice) => {
        if (error) {
          console.warn(error);
          throw new Error("Falha ao escanear dispositivos bluetooth");
        }

        if (scannedDevice && this.authorizedIds.includes(scannedDevice.id)) {
          const distance = calculateDistanceRssi(
            scannedDevice.rssi ?? 0,
            MEASURE,
            MULTIPLIER
          );

          const beacon = MappedBeacons.find((b) => b.id === scannedDevice.id)!;
          beacon.distance = distance;
          beacon.rssi = scannedDevice.rssi ?? 0
          callback(beacon);
        }
      }
    );
  }

  async stopScan() {
    await this.manager.stopDeviceScan();
  }
}

export const BLEService = new BLEServiceInstance();