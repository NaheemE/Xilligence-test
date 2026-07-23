import SafeAreaWrapper from "@/components/SafeAreaWrapper";
import Typography from "@/components/Typography";
import useStyles from "./useStyle";

const Login = () => {
  const styles = useStyles();

  return (
    <SafeAreaWrapper style={[styles.container]}>
      <Typography text="Acme Dashboard" titleSize="h1" />
      <Typography text="Welcome back! Please login" secondary />
      <Typography text="to continue" secondary />
    </SafeAreaWrapper>
  );
};

export default Login;
