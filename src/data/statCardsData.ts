import { Feather } from "@expo/vector-icons";

export type StatCardData = {
  id: string;
  title: string;
  value: string;
  change: string;
  iconName: keyof typeof Feather.glyphMap;
  color: string;
  bgColor: string;
};

export const statCardsData: StatCardData[] = [
  {
    id: "1",
    title: "Total Sales",
    value: "$25,690",
    change: "+12.5%",
    iconName: "shopping-cart",
    color: "#8B5CF6",
    bgColor: "#f1edfc",
  },
  {
    id: "2",
    title: "Revenue",
    value: "$8,450",
    change: "+8.2%",
    iconName: "dollar-sign",
    color: "#10B981",
    bgColor: "#eefdf6",
  },
  {
    id: "3",
    title: "Orders",
    value: "1,245",
    change: "+15.3%",
    iconName: "package",
    color: "#F59E0B",
    bgColor: "#FFFBEB",
  },
  {
    id: "4",
    title: "Customers",
    value: "856",
    change: "+10.1%",
    iconName: "users",
    color: "#3B82F6",
    bgColor: "#EFF6FF",
  },
];
