import loginData from "@/data/login.json";
import { useUserStore } from "@/store/userStore";
import { storage } from "@/utils/storage";
import { useRouter } from "expo-router";
import { useFormik } from "formik";
import { useState } from "react";
import { Alert } from "react-native";
import * as Yup from "yup";

const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

const useLogin = () => {
  const savedEmail = storage.getString("remembered_email") || "";
  const savedPassword = storage.getString("remembered_password") || "";
  const initialRememberMe = savedEmail.length > 0 && savedPassword.length > 0;
  const [rememberMe, setRememberMe] = useState(initialRememberMe);
  const router = useRouter();
  const { login } = useUserStore();

  const formik = useFormik({
    initialValues: {
      email: savedEmail,
      password: savedPassword,
    },
    validationSchema,
    onSubmit: (values) => {
      const { email, password } = values;
      const { user, token, message, success } = loginData;

      if (email === user.email && password === user.password) {
        if (success) {
          Alert.alert("Success", message);

          if (rememberMe) {
            storage.set("remembered_email", email);
            storage.set("remembered_password", password);
          } else {
            storage.remove("remembered_email");
            storage.remove("remembered_password");
          }

          login(user, token);
          router.replace("/(tabs)/dashboard");
        }
      } else {
        Alert.alert("Error", "Invalid email or password.");
      }
    },
  });

  return { formik, rememberMe, setRememberMe };
};

export default useLogin;
