import { Line } from "@/types/line"

export interface IShelfPrediction {
  numberOfLines: number
  lines: Line[] // [x1, y1, x2, y2]
}