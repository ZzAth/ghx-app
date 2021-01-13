import React from "react";

import { Scene } from "react-native-router-flux";
import AppIcon from "../common/AppIcon";
import AddStock from "../components/AddStock";

export default function StockNavigation() {
  return (
    <Scene
      key="addStock"
      component={AddStock}
      icon={({ tintColor }) => <AppIcon color={tintColor} />}
    />
  );
}
