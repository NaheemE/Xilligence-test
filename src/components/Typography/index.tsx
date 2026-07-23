import { Text } from "react-native";
import useStyles from "./useStyles";

interface TypographyProps {
  text: string;
  titleSize?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  secondary?: boolean;
  black?: boolean;
}

const Typography = ({ text, titleSize, secondary, black }: TypographyProps) => {
  const styles = useStyles(titleSize, secondary, black);

  return <Text style={styles.textStyle}>{text}</Text>;
};

export default Typography;
