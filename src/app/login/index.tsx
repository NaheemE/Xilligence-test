import CustomInput from "@/components/CustomInput";
import SafeAreaWrapper from "@/components/SafeAreaWrapper";
import Typography from "@/components/Typography";
import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import {
  KeyboardAvoidingView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import useLogin from "./useLogin";
import useStyles from "./useStyle";

const Logo = require("@/assets/images/logo.png");
const GoogleLogo = require("@/assets/images/google-logo.png");
const AppleLogo = require("@/assets/images/apple-logo.png");

const Login = () => {
  const styles = useStyles();
  const { formik, rememberMe, setRememberMe } = useLogin();

  return (
    <SafeAreaWrapper style={styles.container} bottomPadding>
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.infoWrapper}>
            <Image style={styles.img} source={Logo} />
            <Typography text="Acme Dashboard" titleSize="h1" />
            <Typography text="Welcome back! Please login" secondary />
            <Typography text="to continue" secondary />
          </View>
          <CustomInput
            label="Email"
            placeholder="Enter your email"
            iconName="mail"
            keyboardType="email-address"
            autoCapitalize="none"
            value={formik.values.email}
            onChangeText={formik.handleChange("email")}
            onBlur={formik.handleBlur("email")}
            error={formik.errors.email}
            touched={formik.touched.email}
          />

          <CustomInput
            label="Password"
            placeholder="Enter your password"
            iconName="lock"
            isPassword
            value={formik.values.password}
            onChangeText={formik.handleChange("password")}
            onBlur={formik.handleBlur("password")}
            error={formik.errors.password}
            touched={formik.touched.password}
          />

          <View style={styles.optionsRow}>
            <TouchableOpacity
              style={styles.checkboxContainer}
              onPress={() => setRememberMe((prev) => !prev)}
              activeOpacity={0.7}
            >
              <View
                style={[styles.checkbox, rememberMe && styles.checkboxChecked]}
              >
                {rememberMe && (
                  <Feather name="check" size={14} color="#FFFFFF" />
                )}
              </View>
              <Text style={styles.checkboxText}>Remember Me</Text>
            </TouchableOpacity>

            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.loginBtn}
            activeOpacity={0.8}
            onPress={() => formik.handleSubmit()}
          >
            <Text style={styles.loginBtnText}>Login</Text>
          </TouchableOpacity>

          <View style={{ width: "100%" }}>
            {/* Divider */}
            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or continue with</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Social Buttons */}
            <View style={styles.socialButtonsContainer}>
              <TouchableOpacity style={styles.socialBtn} activeOpacity={0.7}>
                <Image source={GoogleLogo} style={styles.socialLogo} />
                <Text style={styles.socialBtnText}>Google</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.socialBtn} activeOpacity={0.7}>
                <Image source={AppleLogo} style={styles.socialLogo} />
                <Text style={styles.socialBtnText}>Apple</Text>
              </TouchableOpacity>
            </View>

            {/* Footer */}
            <View style={styles.footerContainer}>
              <Text style={styles.footerText}>Don't have an account?</Text>
              <TouchableOpacity activeOpacity={0.7}>
                <Text style={styles.signUpText}>Sign up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaWrapper>
  );
};

export default Login;
