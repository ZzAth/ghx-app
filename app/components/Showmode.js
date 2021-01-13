import React from "react";
import { View, StyleSheet } from "react-native";
import ImageList from "../components/ImageList";
import DetailBlock from "../components/DetailBlock";
import numberFormat from "../common/numberFormat";
import Screen from "../common/Screen";
import useGems from "../hooks/useGems";
import AppScreenHeader from "../common/AppScreenHeader";
import HeatBadge from "../components/HeatBadge";
import { colors } from "../config/colors";

function Showmode({ gem, onSet }) {
  const stone = useGems();
  const { name, pieces, weight, value, isHeated } = gem;

  const stock = [
    {
      title: "Name",
      subtitle: name,
      leftIcon: { image: require("../../assets/logoTransparent.png") },
    },
    {
      title: "Weight",
      subtitle: `${weight} ct`,
      leftIcon: { name: "umbraco", type: "material-community" },
    },
    {
      title: "Pieces",
      subtitle: `${pieces} ${pieces === "1" ? "piece" : "pcs"}`,
      leftIcon: { name: "water", type: "entypo" },
      numberFormat: true,
    },
    {
      title: "Treatments",
      subtitle: `${isHeated ? "Heated" : "None"}`,
      leftIcon: { name: "fire", type: "material-community" },
      numberFormat: true,
    },
    {
      title: "Value",
      subtitle: `Rs. ${numberFormat(value || 0)}`,
      leftIcon: { name: "tag", type: "entypo" },
    },
  ];

  return (
    <Screen>
      <AppScreenHeader
        back
        style={{ fontSize: 20 }}
        onBack={() => onSet(false)}
      />
      <View style={[styles.container]}>
        <View style={styles.fireBadge}></View>
        <ImageList showmode images={stone.getImageList({ gem })} />
      </View>

      <DetailBlock showmode list={stock} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { marginHorizontal: 10 },
  fireBadge: {
    position: "absolute",
    margin: 5,
    zIndex: 10,
  },
  titleBlock: {
    borderRadius: 0,
    margin: 0,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    padding: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 25,
    fontWeight: "600",
    color: colors.primaryDark,
  },
});

export default Showmode;
