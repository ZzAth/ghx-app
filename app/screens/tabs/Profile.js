import React from "react";
import { View, StyleSheet, Linking } from "react-native";
import AppIconButton from "../../common/AppIconButton";
import AppScreenHeader from "../../common/AppScreenHeader";
import Logo from "../../common/Logo";
import Screen from "../../common/Screen";
import { colors } from "../../config/colors";
import useAuth from "../../hooks/useAuth";
import decode from "jwt-decode";
import AppText from "../../common/AppText";
import { height } from "../../config/dimensions";
import moment from "moment";
import obj from "objectid-to-timestamp";
import AppButton from "../../common/AppButton";

function Profile() {
  const auth = useAuth();
  const user = decode(auth.currentUser);
  const today = Date.now();
  const joinedAt = obj(user._id);
  const diff = moment(today).diff(joinedAt, "days");

  const handleContact = async () => {
    await Linking.openURL("whatsapp://send?text=" + "" + "&phone=+94776623466")
      .then((data) => {
        console.log("WhatsApp Opened successfully " + data);
      })
      .catch(() => {
        alert("Make sure WhatsApp installed on your device");
      });
  };
  return (
    <Screen
      header={
        <AppScreenHeader
          rightElement={
            <AppIconButton
              onPress={() => auth.signOut()}
              name="power"
              type="feather"
              size={30}
            />
          }
        />
      }
    >
      <View style={styles.container}>
        <View style={styles.content}>
          <View style={styles.det}>
            <View>
              <Logo />
            </View>
            <AppText style={styles.text1}>
              Let us know what's on your mind.
            </AppText>
            <AppText style={styles.text}>
              {user.name}! Your thoughts are valuable in helping improve our
              product. If you're looking to get help or want to report a bug
            </AppText>

            <AppButton
              onPress={handleContact}
              containerStyle={styles.margin}
              center
              textColor={colors.primaryColor}
              noBackgroundStyles
              text="Contact Us"
            />
          </View>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  margin: {
    margin: 20,
  },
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
  text: {
    textAlign: "center",
    fontSize: 18,
    color: colors.gray,
    // marginVertical: 10,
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

export default Profile;
