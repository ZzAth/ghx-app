import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import Screen from "../../common/Screen";
import AppInput from "../../common/AppInput";
import AppText from "../../common/AppText";
import { colors } from "../../config/colors";
import AppButton from "../../common/AppButton";
import Logo from "../../common/Logo";
import { Formik } from "formik";
import * as Yup from "yup";
import useAuth from "../../hooks/useAuth";
import { height, width } from "../../config/dimensions";
import { Actions } from "react-native-router-flux";

function Join() {
  const [disabled, setDisabled] = useState(false);
  const auth = useAuth();
  const validationSchema = Yup.object().shape({
    code: Yup.string().min(3).required().label("Invite code"),
    phone: Yup.string().required().label("Phone number"),
    password: Yup.string().min(6).required().label("Password"),
    retype: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords do not match")
      .required()
      .label("Retype Password"),
  });

  const handleSubmit = async ({ name, phone, password, code }) => {
    const user = await auth.signUp({ name, phone, password, code });
    if (user.status === "Approved") await auth.signIn({ phone, password });
  };
  const handleSignin = () => {
    Actions.jump("signin");
  };
  return (
    <Screen style={styles.container}>
      <View style={styles.xcontainer}>
        <View style={styles.content}>
          <Logo />
          <Formik
            initialValues={{ phone: "", password: "", code: "" }}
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
                  text="Sign Up"
                  style={styles.signUp}
                  color={colors.primaryColor}
                />
                <AppInput
                  // label="Name"
                  icon={{ name: "lock", type: "feather" }}
                  onChangeText={handleChange("code")}
                  onBlur={() => setFieldTouched("code")}
                  helper={touched.code && errors.code}
                  placeholder="Invite code"
                  autoCapitalize="characters"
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
                  // label="Password"
                  icon={{ name: "lock", type: "feather" }}
                  onChangeText={handleChange("password")}
                  onBlur={() => setFieldTouched("password")}
                  helper={touched.password && errors.password}
                  placeholder="Password"
                  secureTextEntry
                />
                <AppInput
                  // label="Password"
                  icon={{ name: "lock", type: "feather" }}
                  onChangeText={handleChange("retype")}
                  onBlur={() => setFieldTouched("retype")}
                  helper={touched.retype && errors.retype}
                  placeholder="Retype Password"
                  secureTextEntry
                />
                <View style={styles.buttonContainer}>
                  <AppButton
                    text="Register"
                    onPress={handleSubmit}
                    disabled={disabled}
                  />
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
    // marginVertical: 30,
  },
  glog: {
    color: colors.primaryColor,
    fontSize: 30,
    fontWeight: "700",
  },
  signUp: {
    fontSize: 40,
    marginTop: 20,
    marginVertical: 10,
  },
  buttonContainer: {
    marginVertical: 20,
  },
  signIn: {
    marginTop: 10,
    backgroundColor: colors.yellow,
  },
});

export default Join;
