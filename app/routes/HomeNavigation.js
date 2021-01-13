import React from "react";
import { View, Text } from "react-native";
import { Scene } from "react-native-router-flux";
import AppIcon from "../common/AppIcon";
import AddStock from "../components/AddStock";
import Home from "../screens/tabs/Home";

export default function HomeNavigation() {
  return (
    <Scene
      key="home"
      component={AddStock}
      icon={({ tintColor }) => <AppIcon color={tintColor} />}
    />
  );
}
