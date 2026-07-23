import { StatCardData } from "@/data/statCardsData";
import { Feather } from "@expo/vector-icons";
import { Text, View } from "react-native";
import Typography from "../Typography";
import useStyles from "./useStyles";

type StatCardProps = Omit<StatCardData, "id">;

const StatCard = ({
  title,
  value,
  change,
  iconName,
  color,
  bgColor,
}: StatCardProps) => {
  const styles = useStyles();

  return (
    <View
      style={[styles.card, { backgroundColor: bgColor, borderColor: color }]}
    >
      <View style={[styles.iconWrapper, { backgroundColor: color }]}>
        <Feather name={iconName} size={20} color="#FFFFFF" />
      </View>
      <Typography text={title} titleSize="h5" black />
      <Typography text={value} titleSize="h1" black />
      <View style={styles.changeContainer}>
        <Text style={[styles.changeText]}>{change}</Text>
        <Text style={styles.changeSubtitle}>from last month</Text>
      </View>
    </View>
  );
};

export default StatCard;
