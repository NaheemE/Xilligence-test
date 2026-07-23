import { Text } from "react-native";
import useStyles from "./useStyles";

interface TypographyProps {
  text: string;
  titleSize?: "h1" | "h2" | "h3";
}

const Typography = ({ text, titleSize }: TypographyProps) => {
  const styles = useStyles(titleSize);

  return <Text style={styles.textStyle}>{text}</Text>;
};

export default Typography;
