import React from "react";
import { View, StyleSheet } from "react-native";
import { Actions } from "react-native-router-flux";
import AppIconButton from "../common/AppIconButton";
import AppListItem from "../common/AppListItem";
import AppScreenHeader from "../common/AppScreenHeader";
import AppText from "../common/AppText";
import Devider from "../common/Devider";
import Screen from "../common/Screen";
import { colors } from "../config/colors";
import ImageList from "./ImageList";

function Certificates({ gem }) {
  const list = gem.certificates.reverse();

  const handleAdd = () => {
    Actions.jump("addCertificate", { gem });
  };
  const handleBack = () => {
    Actions.jump("gemProfile", { gem });
  };
  return (
    <Screen
      header={
        <AppScreenHeader
          back
          onBack={handleBack}
          rightElement={
            <AppIconButton
              onPress={handleAdd}
              name="plus"
              type="antdesign"
              // color={colors.primaryDark}
              size={35}
            />
          }
        >
          Certificates
        </AppScreenHeader>
      }
    >
      <View style={styles.container}>
        {list.map((li) => {
          return (
            <View key={li._id}>
              <ImageList images={li.imageLinks} />
              <View style={styles.cont}>
                <AppText style={styles.text}>{li.provider}</AppText>
                <AppText style={styles.sub}>{li.provider}</AppText>
              </View>
            </View>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { padding: 15 },
  text: {
    fontSize: 19,
    fontWeight: "600",
  },
  sub: {
    color: "gray",
    fontWeight: "500",
    fontSize: 16,
  },
  cont: {
    padding: 5,
  },
});

export default Certificates;
