import React from "react";
import { Router, Scene, Modal, Tabs } from "react-native-router-flux";
import AppIcon from "../common/AppIcon";

import AddStock from "../components/AddStock";
import Home from "../screens/tabs/Home";
import Test from "../screens/Test";
import Stocks from "../screens/tabs/Stocks";
import History from "../screens/tabs/History";
import Connections from "../screens/tabs/Connections";

export default function RootNavigation() {
  return (
    <Router>
      <Scene key="root" hideNavBar>
        <Modal>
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
              icon={({ tintColor }) => (
                <AppIcon name="diamond" color={tintColor} />
              )}
            >
              <Scene key="addStock" component={AddStock} />
            </Scene>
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
        </Modal>
      </Scene>
    </Router>
  );
}
