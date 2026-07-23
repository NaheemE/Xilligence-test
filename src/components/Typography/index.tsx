import { Text } from "react-native";
import useStyles from "./useStyles";

interface TypographyProps {
  text: string;
  titleSize?: "h1" | "h2" | "h3";
  secondary?: boolean;
}

const Typography = ({ text, titleSize, secondary }: TypographyProps) => {
  const styles = useStyles(titleSize, secondary);

  return <Text style={styles.textStyle}>{text}</Text>;
};

export default Typography;
