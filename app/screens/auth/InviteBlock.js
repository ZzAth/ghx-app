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

function InviteBlock() {
  const [disabled, setDisabled] = useState(false);
  const handleInvitecode = () => {
    Actions.push("join");
  };
  const handleRegister = () => {
    Actions.push("register");
  };
  return (
    <Screen style={styles.container}>
      <View style={styles.xcontainer}>
        <View style={styles.content}>
          <Logo />
          <AppText
            text="Gemlog is invite-only right now"
            center
            style={styles.signIn}
            color={colors.primaryDark}
          />
          <React.Fragment>
            <View style={styles.buttonContainer}>
              <AppButton
                disabled={disabled}
                onPress={handleRegister}
                text="Get an Invite"
              />
              <AppButton
                onPress={handleInvitecode}
                containerStyle={styles.signUp}
                text="I have an invite code"
              />
              {/* <Button title="Forgotten Password?" /> */}
            </View>
          </React.Fragment>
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
  InviteBlock: {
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
  signIn: {
    fontSize: 25,
    marginTop: 20,
    marginVertical: 10,
  },
});

export default InviteBlock;
