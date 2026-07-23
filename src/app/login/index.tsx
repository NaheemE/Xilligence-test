import SafeAreaWrapper from "@/components/SafeAreaWrapper";
import Typography from "@/components/Typography";
import useStyles from "./useStyle";

const Login = () => {
  const styles = useStyles();

  return (
    <SafeAreaWrapper style={styles.container}>
      <Typography text="Login" titleSize="h1" />
    </SafeAreaWrapper>
  );
};

export default Login;
