import { cloneDeep } from "lodash";
import React, { useState } from "react";
import { Fragment } from "react";
import { Alert } from "react-native";
import { View, StyleSheet } from "react-native";
import { Actions } from "react-native-router-flux";
import api from "../../apis/api";
import AppButton from "../../common/AppButton";
import AppInput from "../../common/AppInput";
import AppScreenHeader from "../../common/AppScreenHeader";
import AppText from "../../common/AppText";
import Br from "../../common/Br";
import Screen from "../../common/Screen";

const formInit = {
  phone: "",
  code: "",
  password: "",
  confirmPassword: "",
};

function ForgottenPassword() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(cloneDeep(formInit));

  const handleReset = async () => {
    const res = await api.get("auth/user", { phone });
    if (!res.ok) return Alert.alert("Error", res.originalError.message);

    const found = res.data[0];
    if (!found)
      return Alert.alert(
        "User not found",
        `The phone number doesn't seems to be corrent. Please check the phone number.`
      );

    const reset = await api.post("auth/resetPassword", { phone });
    if (reset.ok) {
      setStep(2);
    }
  };
  const handleConfirm = async () => {
    const res = await api.post("auth/confirm", { phone, code });
    if (!res.ok) {
      if (res.status === 400) {
        return Alert.alert("Invalid Code", res.data);
      }
      return Alert.alert("Something went wrong..", res.originalError.message);
    }
    setStep(3);
  };
  const handleResetPassword = async () => {
    if (password.length < 6) {
      return setError({
        ...error,
        confirmPassword: "Password must contain atleast 6 digits.",
      });
    } else if (password !== confirmPassword) {
      return setError({
        ...error,
        confirmPassword: "Password doesn't match.",
      });
    }
    setError({
      ...error,
      confirmPassword: "",
    });
    const res = await api.post("auth/resetConfirm", { phone, password });
    if (!res.ok) {
      return Alert.alert("Error", res.originalError.message);
    }

    Actions.jump("signin");
  };

  const [error, setError] = useState();
  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });

    if (name === "confirmPassword") {
      if (password !== value)
        setError({ ...error, [name]: `Password doesn't match.` });
      else {
        setError({ ...error, [name]: `` });
      }
    }
  };

  const { phone, code, password, confirmPassword } = form;
  return (
    <Screen header={<AppScreenHeader back>Forgotten Password</AppScreenHeader>}>
      <View style={styles.container}>
        <Br />
        <Br />

        <AppText>Enter your phone number to reset the password</AppText>
        <Br />
        <AppInput
          icon={{ name: "mobile1", type: "antdesign" }}
          placeholder="Phone number"
          keyboardType="phone-pad"
          onChangeText={(t) => handleChange("phone", t)}
          editable={step === 1}
          value={phone}
        />
        <Br />
        {step === 1 && (
          <AppButton
            onPress={handleReset}
            noBackgroundStyles
            textStyles={styles.textBtn}
            containerStyle={{ alignItems: "center" }}
            text="Receive code"
          />
        )}

        {step === 2 && (
          <Fragment>
            <Br />
            <AppInput
              icon={{ name: "key", type: "feather" }}
              placeholder="Reset code"
              keyboardType="number-pad"
              onChangeText={(t) => handleChange("code", t)}
              value={code}
            />
            <Br />

            <AppButton
              onPress={handleConfirm}
              noBackgroundStyles
              textStyles={styles.textBtn}
              containerStyle={{ alignItems: "center" }}
              text="Confirm"
            />
          </Fragment>
        )}

        {step === 3 && (
          <Fragment>
            <AppInput
              icon={{ name: "lock", type: "feather" }}
              placeholder="Password"
              onChangeText={(t) => handleChange("password", t)}
              value={password}
              secureTextEntry
            />
            <Br />
            <AppInput
              icon={{ name: "lock", type: "feather" }}
              placeholder="Confirm Password"
              onChangeText={(t) => handleChange("confirmPassword", t)}
              value={confirmPassword}
              helper={error?.confirmPassword || " "}
              secureTextEntry
            />
            <Br />
            <AppButton
              onPress={handleResetPassword}
              noBackgroundStyles
              textStyles={styles.textBtn}
              containerStyle={{ alignItems: "center" }}
              text="Reset password"
            />
          </Fragment>
        )}
        <Br />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },
  textBtn: {
    color: "dodgerblue",
    textAlign: "center",
    fontWeight: "400",
  },
});

export default ForgottenPassword;
