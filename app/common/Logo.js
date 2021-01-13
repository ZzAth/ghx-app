import React from "react";
import { View, StyleSheet, Image } from "react-native";

function Logo({ containerStyle }) {
  return (
    <View style={[styles.container, containerStyle]}>
      <Image style={styles.logo} source={require("../../assets/logo.jpg")} />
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

export default Logo;
