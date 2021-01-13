import React from "react";
import { StyleSheet, View } from "react-native";
import AppText from "../../common/AppText";
import Br from "../../common/Br";
import Logo from "../../common/Logo";

import Screen from "../../common/Screen";
import { colors } from "../../config/colors";

import { height } from "../../config/dimensions";

export default function Verification({ personName, business }) {
  return (
    <Screen style={styles.container}>
      <View style={styles.content}>
        <View style={styles.det}>
          <View>
            <Logo />
          </View>
          <AppText style={styles.text1}>Glad you are here.</AppText>
          <AppText style={styles.text}>
            {personName}, You have been signed up as admin for {business}{" "}
            business.
          </AppText>
          <Br />
          <Br />
          <Br />
          <AppText style={styles.text2}>PENDING APPROVAL</AppText>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    position: "relative",
  },
  content: {
    height: height - height / 4,
  },
  text1: {
    textAlign: "center",
    fontSize: 25,
    margin: 10,
  },
  text2: {
    textAlign: "center",
    fontSize: 20,
    margin: 10,
    color: "gray",
  },
  text: {
    textAlign: "center",
    fontSize: 18,
    color: colors.gray,
  },
  det: {
    flexDirection: "column",
    justifyContent: "center",
    padding: 30,
    flexGrow: 1,
  },
  signUp: {
    fontSize: 25,
    marginTop: 20,
    marginVertical: 10,
    textAlign: "center",
  },
});
