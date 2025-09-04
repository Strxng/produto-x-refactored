import { Position } from "@/types/position";

export const calculateDistance = (
  position: Position,
  target: Position
): number => {
  return Math.sqrt(
    Math.pow(target[0] - position[0], 2) +
    Math.pow(target[1] - position[1], 2) +
    Math.pow(target[2] - position[2], 2)
  );
};