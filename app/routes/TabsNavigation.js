import React from "react";
import { Scene, Tabs } from "react-native-router-flux";
import AppIcon from "../common/AppIcon";
import Connections from "../screens/tabs/Connections";
import History from "../screens/tabs/History";
import Home from "../screens/tabs/Home";
import Stocks from "../screens/tabs/Stocks";

export default (
  <Tabs hideNavBar>
    <Scene
      key="home"
      component={Home}
      icon={({ tintColor }) => <AppIcon color={tintColor} />}
    />
    <Scene
      key="stocks"
      initial
      component={Stocks}
      hideNavBar
      icon={({ tintColor }) => <AppIcon name="diamond" color={tintColor} />}
    />
    <Scene
      key="history"
      component={History}
      icon={({ tintColor }) => (
        <AppIcon
          name="cloud-sync"
          type="material-community"
          color={tintColor}
        />
      )}
    />
    <Scene
      key="connections"
      component={Connections}
      icon={({ tintColor }) => (
        <AppIcon name="users" type="feather" color={tintColor} />
      )}
    />
  </Tabs>
);
