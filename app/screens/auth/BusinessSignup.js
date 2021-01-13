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
import api from "../../apis/api";
import { Alert } from "react-native";

function BusinessSignup() {
  const [disabled, setDisabled] = useState(false);
  const [form, setForm] = useState({});
  const auth = useAuth();
  const validationSchema = Yup.object().shape({
    business: Yup.string().required().label("Business name"),
    name: Yup.string().min(3).required().label("Name"),
    phone: Yup.string().required().label("Phone number"),
    password: Yup.string().min(6).required().label("Password"),
    retype: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords do not match")
      .required()
      .label("Retype Password"),
  });
  const [formTouched, setFormtouched] = useState(false);
  const handleSubmit = async ({ name, phone, business, password }) => {
    const res = await api.post("business", { name, phone, business, password });
    if (!res.ok) {
      return Alert.alert("Error", res.data || res.originalError.message);
    }

    Actions.replace("verification", { personName: name, business });
  };

  const handleSignin = () => {
    Actions.replace("signin");
  };

  return (
    <Screen style={styles.container}>
      <View style={styles.xcontainer}>
        <View style={styles.content}>
          <Logo />
          <Formik
            initialValues={{
              name: "",
              phone: "",
              password: "",
              size: "",
              business: "",
              reason: "",
              foundon: "",
            }}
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
                  text="Register you business"
                  style={styles.signUp}
                  color={colors.primaryColor}
                />

                <AppInput
                  icon={{ name: "diamond" }}
                  onChangeText={handleChange("business")}
                  onBlur={() => setFieldTouched("business")}
                  helper={touched.business && errors.business}
                  placeholder="Business name"
                />
                <AppInput
                  // label="Name"
                  icon={{ name: "user", type: "feather" }}
                  onChangeText={handleChange("name")}
                  onBlur={() => setFieldTouched("name")}
                  helper={touched.name && errors.name}
                  placeholder="Name | Nickname"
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
                  // label="Phone Number"
                  icon={{ name: "lock", type: "feather" }}
                  onChangeText={handleChange("password")}
                  onBlur={() => setFieldTouched("password")}
                  helper={touched.password && errors.password}
                  placeholder="Password"
                  secureTextEntry
                />
                <AppInput
                  // label="Phone Number"
                  icon={{ name: "lock", type: "feather" }}
                  onChangeText={handleChange("retype")}
                  onBlur={() => setFieldTouched("retype")}
                  helper={touched.retype && errors.retype}
                  placeholder="Confirm Password"
                  secureTextEntry
                />

                <View style={styles.buttonContainer}>
                  <AppButton
                    text="Register"
                    onPress={handleSubmit}
                    disabled={disabled}
                  />
                  <AppButton
                    onPress={handleSignin}
                    containerStyle={styles.signIn}
                    text="Sign In"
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
  glog: {
    color: colors.primaryColor,
    fontSize: 30,
    fontWeight: "700",
  },
  signUp: {
    fontSize: 30,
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

export default BusinessSignup;
