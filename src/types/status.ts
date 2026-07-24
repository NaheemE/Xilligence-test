import { Feather } from "@expo/vector-icons";

export type StatCardType = {
  id?: string;
  title: string;
  value: string;
  change: string;
  iconName: keyof typeof Feather.glyphMap;
  color: string;
  bgColor: string;
};
