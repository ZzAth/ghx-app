import React, { useEffect, useState } from "react";
import { LogBox } from "react-native";
import { View } from "react-native";
import { StyleSheet } from "react-native";
import { Avatar } from "react-native-elements";
import { Actions } from "react-native-router-flux";
import api from "../apis/api";
import AppIcon from "../common/AppIcon";
import AppIconButton from "../common/AppIconButton";
import AppListItem from "../common/AppListItem";
import AppScreenHeader from "../common/AppScreenHeader";
import AppShadeBlock from "../common/AppShadeBlock";
import AppText from "../common/AppText";
import Br from "../common/Br";
import Devider from "../common/Devider";
import Screen from "../common/Screen";
import { colors } from "../config/colors";
import useAuth from "../hooks/useAuth";

const ProfileBlock = () => {
  const auth = useAuth();
  const logo = require("../../assets/logo.jpg");
  return (
    <View style={styles.profileBlock}>
      <Avatar
        source={logo}
        rounded
        size="large"
        containerStyle={styles.avatar}
      />
      <View>
        <AppText style={styles.name}>{auth.userDetails.name}</AppText>
        <AppText style={styles.phone}>{auth.userDetails.phone}</AppText>
      </View>
    </View>
  );
};

function BusinessProfile({ navigation }) {
  const auth = useAuth();

  const [business, setBusiness] = useState();
  useEffect(() => {
    load();
    const loader = navigation.addListener("willFocus", () => {
      load();
    });
    return () => {
      loader;
    };
  }, []);

  const load = async () => {
    const business = auth.userDetails.business;
    const res = await api.get("business/current", { _id: business });
    setBusiness(res.data);
  };
  if (!business) return false;
  const admin = business.admin?._id === auth?.userDetails._id;
  const members = business.members;
  const owner = business.admin;
  const handlePress = () => {
    Actions.jump("inviteToBusiness");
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
      <ProfileBlock business={business} />
      <Br />
      <Devider />
      <Br />
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <AppText style={styles.bname}>{business.name}</AppText>
        {admin && (
          <AppIconButton
            onPress={handlePress}
            name="plus"
            type="feather"
            size={30}
          />
        )}
      </View>
      <AppShadeBlock style={{ backgroundColor: "#77777710" }}>
        <AppListItem
          title={owner.name}
          subtitle={"Admin"}
          leftIcon={{
            name: "check-circle",
            type: "font-awesome-5",
            color: colors.primaryGreen,
          }}
          subtitleStyle={styles.subtitle}
        />

        {members.map((mem) => {
          const user = mem.user;
          const status = user ? user.status : mem.status;
          return (
            <AppListItem
              key={mem._id}
              title={(user && user.name) || mem.name}
              leftIcon={{
                name:
                  status !== "Pending" ? "check-circle" : "exclamation-circle",
                type: "font-awesome-5",
                color: status !== "Pending" && colors.primaryGreen,
              }}
              subtitle={(user && user.stsatus) || mem.status}
              subtitleStyle={styles.subtitle}
              noBottomDivider
            />
          );
        })}
      </AppShadeBlock>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {},
  bname: {
    paddingLeft: 15,
    fontSize: 18,
    color: "gray",
    fontWeight: "600",
    textTransform: "uppercase",
  },
  name: {
    fontSize: 25,
    fontWeight: "500",
  },
  phone: {
    fontSize: 15,
    color: "gray",
  },
  admin: {
    color: colors.primaryColor,
  },
  profileBlock: {
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  subtitle: { color: "gray", fontWeight: "400", fontSize: 16 },
  avatar: {
    padding: 5,
    marginRight: 10,
    backgroundColor: "white",
  },
});

export default BusinessProfile;
