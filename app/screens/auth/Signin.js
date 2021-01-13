import React, { useState } from "react";
import { View, StyleSheet, Button } from "react-native";
import Screen from "../../common/Screen";
import AppInput from "../../common/AppInput";
import AppText from "../../common/AppText";
import { colors } from "../../config/colors";
import AppButton from "../../common/AppButton";
import { height, width } from "../../config/dimensions";
import Logo from "../../common/Logo";
import { Formik } from "formik";
import * as Yup from "yup";
import { Actions } from "react-native-router-flux";
import useAuth from "../../hooks/useAuth";

function Signin() {
  const [disabled, setDisabled] = useState(false);
  const action = useAuth();
  const validationSchema = Yup.object().shape({
    phone: Yup.string().required().label("Phone number"),
    password: Yup.string().min(6).required().label("Password"),
  });
  const handleRegister = () => {
    Actions.jump("businessSignup");
  };
  const handleSubmit = async ({ phone, password }) => {
    setDisabled(true);
    await action.signIn({ phone, password });
    setDisabled(false);
  };
  const handleForgot = async () => {
    Actions.jump("forgottenPassword");
  };
  return (
    <Screen style={styles.container}>
      <View style={styles.xcontainer}>
        <View style={styles.content}>
          <Logo />
          <Formik
            initialValues={{ phone: "", password: "" }}
            onSubmit={handleSubmit}
            validationSchema={validationSchema}
          >
            {({
              handleChange,
              handleSubmit,
              errors,
              setFieldTouched,
              touched,
            }) => (
              <React.Fragment>
                <AppText
                  text="Sign In"
                  style={styles.signIn}
                  color={colors.primaryColor}
                />
                <AppInput
                  // label="Phone Number"
                  icon={{ name: "mobile1", type: "antdesign" }}
                  onChangeText={handleChange("phone")}
                  onBlur={() => setFieldTouched("phone")}
                  helper={touched.phone && errors.phone}
                  placeholder="Phone number"
                  keyboardType="phone-pad"
                />
                <AppInput
                  containerStyle={{ marginTop: 10 }}
                  icon={{ name: "lock", type: "feather" }}
                  onChangeText={handleChange("password")}
                  onBlur={() => setFieldTouched("password")}
                  helper={touched.password && errors.password}
                  placeholder="Password"
                  secureTextEntry
                />
                <View style={styles.buttonContainer}>
                  <AppButton
                    disabled={disabled}
                    text="Sign in"
                    onPress={handleSubmit}
                  />
                  <AppButton
                    onPress={handleRegister}
                    containerStyle={styles.signUp}
                    text="Register"
                  />
                  <Button onPress={handleForgot} title="Forgotten Password?" />
                </View>
              </React.Fragment>
            )}
          </Formik>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  xcontainer: {
    height: (height * 3.5) / 4,
    flex: 1,
    justifyContent: "center",
  },
  content: {
    padding: 20,
    width: width,
    justifyContent: "center",
  },
  welcome: {
    marginVertical: 20,
  },
  glog: {
    color: colors.primaryColor,
    fontSize: 30,
    fontWeight: "700",
  },
  signIn: {
    fontSize: 40,
    marginTop: 20,
    marginVertical: 10,
  },
  buttonContainer: {
    marginVertical: 20,
  },
  signUp: {
    marginTop: 10,
    backgroundColor: colors.yellow,
  },
});

export default Signin;
