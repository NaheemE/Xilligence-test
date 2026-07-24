import SafeAreaWrapper from "@/components/SafeAreaWrapper";
import { Text } from "react-native";
import useStyles from "./useStyles";

const UserDetail = () => {
  const styles = useStyles();

  return (
    <SafeAreaWrapper style={styles.container}>
      <Text>UserDetail</Text>
    </SafeAreaWrapper>
  );
};

export default UserDetail;
