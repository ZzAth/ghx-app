import React from "react";
import { View, StyleSheet, Platform, Linking } from "react-native";
import AppButton from "../common/AppButton";
import AppText from "../common/AppText";
import Logo from "../common/Logo";
import Screen from "../common/Screen";
import { colors } from "../config/colors";
import { height } from "../config/dimensions";

function ForceUpdateBlock() {
  const handleUpdate = () => {
    if (Platform.OS === "android") {
      Linking.openURL("market://details?id=lk.akto.gemlog");
    }
    if (Platform.OS === "ios") {
      Linking.openURL("itms-apps://apps.apple.com/lk/app/gemlog/id1537241627");
    }
  };
  return (
    <Screen style={styles.container}>
      <View style={styles.content}>
        <View style={styles.det}>
          <View>
            <Logo />
          </View>
          <AppText style={styles.text1}>Update found</AppText>
          <AppText style={styles.text}>
            Gemlog has very important updates, To continue please update to the
            latest version.
          </AppText>
          <View style={styles.update}>
            <AppButton
              text="Update"
              noBackgroundStyles
              center
              textColor={colors.primaryColor}
              onPress={handleUpdate}
            />
          </View>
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
  update: {
    marginVertical: 10,
  },
  text1: {
    textAlign: "center",
    fontSize: 25,
    margin: 10,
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

export default ForceUpdateBlock;
