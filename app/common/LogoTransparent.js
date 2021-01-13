import React from "react";
import { View, StyleSheet, Image } from "react-native";

function LogoTransparent({ containerStyle, logoStyle }) {
  return (
    <View style={[styles.container, containerStyle]}>
      <Image
        style={[styles.logo, logoStyle]}
        source={require("../../assets/logoTransparent.png")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  logo: {
    height: 120,
    width: 140,
    resizeMode: "cover",
  },
});

export default LogoTransparent;
