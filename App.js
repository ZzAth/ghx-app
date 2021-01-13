import React, { useState } from "react";
import { Router, Tabs, Scene, Modal } from "react-native-router-flux";
import AppIcon from "./app/common/AppIcon";
import Signin from "./app/screens/auth/Signin";

import AddStock from "./app/components/AddStock";
import GemProfile from "./app/screens/GemProfile";
import Upgrades from "./app/components/Upgrades";
import EditStock from "./app/components/EditStock";
import SignUp from "./app/screens/auth/Signup";
import Verification from "./app/screens/auth/Verification";
import AuthContext from "./app/screens/auth/Context";
import { AppLoading } from "expo";
import AsyncStorage from "@react-native-community/async-storage";
import api from "./app/apis/api";
import GemList from "./app/components/GemList";
import GemFolder from "./app/screens/GemFolder";
import Constants from "expo-constants";
import AddFolder from "./app/components/AddFolder";
import EditFolder from "./app/components/EditFolder";
import AddCost from "./app/components/AddCost";
import FolderList from "./app/components/FolderList";
import Stones from "./app/components/Stones";
import { StyleSheet } from "react-native";
import Folders from "./app/components/Folders";
import Types from "./app/components/Types";

import { colors } from "./app/config/colors";
import AppTabLabel from "./app/common/AppTabLabel";
import Notes from "./app/components/Notes";
import InviteBlock from "./app/screens/auth/InviteBlock";
import Join from "./app/screens/auth/Join";
import AnswersList from "./app/screens/auth/AnswersList";
import Test from "./app/screens/Test";
import EditSellStone from "./app/components/EditSellStone";
import UpgradeStone from "./app/components/UpgradeStone";
import ExpenseForm from "./app/components/ExpenseForm";
import GemCosts from "./app/components/GemCosts";
import EditExpenseForm from "./app/components/EditExpenseForm";
import EditUpgradeStone from "./app/components/EditUpgradeStone";
import GiveStone from "./app/components/GiveStone";
import EditGiveStone from "./app/components/EditGiveStone";
import GivenByTo from "./app/components/GivenByTo";
import GemThumbList from "./app/components/GemThumbList";
import useNotifications from "./app/hooks/useNotifications";
import BusinessSignup from "./app/screens/auth/BusinessSignup";
import BusinessProfile from "./app/components/BusinessProfile";
import InviteToBusiness from "./app/components/InviteToBusiness";
import ForgottenPassword from "./app/screens/auth/ForgottenPassword";
import SellStone from "./app/components/SellStone";
import Certificates from "./app/components/Certificates";
import AddCertificate from "./app/components/AddCertificate";

export default function App() {
  const [user, setUser] = useState();
  const [isReady, setIsReady] = useState(false);
  const notifications = useNotifications();

  function restoreToken() {
    if (!user) {
      AsyncStorage.getItem("token").then((usr) => {
        if (usr) {
          setUser(usr);
          api.setHeader("x-auth-token", usr);
          notifications.registerNotification();
        }
      });
      return false;
    }

    if (user) {
      notifications.registerNotification();
    }
  }

  if (!isReady)
    return (
      <AppLoading
        startAsync={restoreToken}
        autoHideSplash={true}
        onFinish={() => {
          setIsReady(true);
        }}
      />
    );

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      <Router>
        <Scene key="root" hideNavBar>
          {/* <Scene key="test" component={Test} /> */}

          {!user && (
            <Scene hideNavBar>
              <Scene key="signin" component={Signin} />
              <Scene key="businessSignup" component={BusinessSignup} />
              <Scene key="inviteBlock" component={InviteBlock} />
              <Scene key="join" component={Join} />
              <Scene key="register" component={SignUp} />
              <Scene key="verification" component={Verification} />
              <Scene key="answers" component={AnswersList} />
              <Scene key="forgottenPassword" component={ForgottenPassword} />
            </Scene>
          )}

          {user && (
            <Modal>
              <Tabs hideNavBar>
                <Scene
                  key="stocksx"
                  hideNavBar
                  icon={({ tintColor, focused }) => (
                    <AppIcon
                      size={20}
                      name="diamond"
                      color={focused ? colors.primaryColor : tintColor}
                    />
                  )}
                  tabBarLabel={(i) => (
                    <AppTabLabel {...i} label="Stocks" showTint />
                  )}
                >
                  <Tabs
                    tabBarStyle={styles.tabbar}
                    tabBarPosition="top"
                    indicatorStyle={styles.indicator}
                    labelStyle={styles.label}
                    hideNavBar
                  >
                    <Scene
                      initial
                      hideNavBar
                      key="stones"
                      component={Stones}
                      tabBarLabel={(i) => <AppTabLabel {...i} label="Stones" />}
                    />
                    <Scene
                      tabBarLabel={(i) => (
                        <AppTabLabel {...i} label="Folders" />
                      )}
                      hideNavBar
                      key="folders"
                      component={Folders}
                    />

                    <Scene
                      tabBarLabel={(i) => <AppTabLabel {...i} label="Types" />}
                      hideNavBar
                      key="types"
                      component={Types}
                    />
                  </Tabs>
                  <Scene key="folderList" component={FolderList} />
                  <Scene key="addFolder" component={AddFolder} />
                  <Scene key="editFolder" component={EditFolder} />
                  <Scene key="addCost" component={AddCost} />
                  <Scene key="sellStone" component={SellStone} />
                  <Scene key="addStock" component={AddStock} />
                  <Scene key="gemList" component={GemList} />
                  <Scene key="gemFolder" component={GemFolder} />
                  <Scene key="editStock" component={EditStock} />
                  <Scene key="gemProfile" component={GemProfile} />
                  <Scene key="note" component={Notes} />
                  <Scene key="upgradeStone" component={UpgradeStone} />
                  <Scene key="editUpgrade" component={EditUpgradeStone} />
                  <Scene key="addExpense" component={ExpenseForm} />
                  <Scene key="editExpense" component={EditExpenseForm} />
                  <Scene key="costs" component={GemCosts} />
                  <Scene key="upgrades" component={Upgrades} />
                  <Scene key="giveStone" component={GiveStone} />
                  <Scene key="certificates" component={Certificates} />
                  <Scene key="addCertificate" component={AddCertificate} />
                </Scene>
                <Scene
                  hideNavBar
                  key="sales"
                  tabBarLabel={(i) => (
                    <AppTabLabel {...i} label="Sold" showTint />
                  )}
                  icon={({ tintColor, focused }) => (
                    <AppIcon
                      size={20}
                      name="sellsy"
                      color={focused ? colors.primaryColor : tintColor}
                    />
                  )}
                >
                  <Tabs
                    tabBarStyle={styles.tabbar}
                    tabBarPosition="top"
                    indicatorStyle={styles.indicator}
                    labelStyle={styles.label}
                  >
                    <Scene
                      initial
                      hideNavBar
                      key="stones"
                      component={(i) => <Stones {...i} sold />}
                      tabBarLabel={(i) => <AppTabLabel {...i} label="Stones" />}
                    />
                    <Scene
                      tabBarLabel={(i) => (
                        <AppTabLabel {...i} label="Folders" />
                      )}
                      hideNavBar
                      key="folders"
                      component={(i) => <Folders {...i} sold />}
                    />

                    <Scene
                      tabBarLabel={(i) => <AppTabLabel {...i} label="Types" />}
                      hideNavBar
                      key="types"
                      component={(i) => <Types {...i} sold />}
                    />
                  </Tabs>
                  <Scene key="folderList" component={FolderList} />
                  <Scene key="editFolder" component={EditFolder} />
                  <Scene key="addCost" component={AddCost} />
                  <Scene key="gemList" component={GemList} />
                  <Scene key="gemFolder" component={GemFolder} />
                  <Scene key="editSold" component={EditSellStone} />
                  <Scene key="gemProfile" component={GemProfile} />
                  <Scene key="note" component={Notes} />
                  <Scene key="upgrades" component={Upgrades} />
                  <Scene key="costs" component={GemCosts} />
                  <Scene key="editUpgrade" component={EditUpgradeStone} />
                  <Scene key="addExpense" component={ExpenseForm} />
                  <Scene key="editExpense" component={EditExpenseForm} />
                </Scene>

                <Scene
                  hideNavBar
                  key="given"
                  tabBarLabel={(i) => (
                    <AppTabLabel {...i} label="Given" showTint />
                  )}
                  icon={({ tintColor, focused }) => (
                    <AppIcon
                      size={20}
                      name="hands-helping"
                      type="font-awesome-5"
                      color={focused ? colors.primaryColor : tintColor}
                    />
                  )}
                >
                  <Tabs
                    tabBarStyle={styles.tabbar}
                    tabBarPosition="top"
                    indicatorStyle={styles.indicator}
                    labelStyle={styles.label}
                  >
                    <Scene
                      initial
                      hideNavBar
                      key="stones"
                      component={(i) => <Stones {...i} given />}
                      tabBarLabel={(i) => <AppTabLabel {...i} label="Stones" />}
                    />
                    <Scene
                      tabBarLabel={(i) => <AppTabLabel {...i} label="List" />}
                      hideNavBar
                      key="folders"
                      component={(i) => <GivenByTo {...i} given />}
                    />

                    <Scene
                      tabBarLabel={(i) => <AppTabLabel {...i} label="Types" />}
                      hideNavBar
                      key="types"
                      component={(i) => <Types {...i} given />}
                    />
                  </Tabs>
                  <Scene key="folderList" component={FolderList} />
                  <Scene key="editFolder" component={EditFolder} />
                  <Scene key="addCost" component={AddCost} />
                  <Scene key="gemList" component={GemList} />
                  <Scene key="gemFolder" component={GemFolder} />
                  <Scene key="editSold" component={EditSellStone} />
                  <Scene key="gemProfile" component={GemProfile} />
                  <Scene key="note" component={Notes} />
                  <Scene key="upgrades" component={Upgrades} />
                  <Scene key="costs" component={GemCosts} />
                  <Scene key="editUpgrade" component={EditUpgradeStone} />
                  <Scene key="addExpense" component={ExpenseForm} />
                  <Scene key="editExpense" component={EditExpenseForm} />
                  <Scene key="editGiven" component={EditGiveStone} />
                  <Scene key="gemThumbList" component={GemThumbList} />
                </Scene>

                <Scene
                  hideNavBar
                  name="profile"
                  tabBarLabel={(i) => (
                    <AppTabLabel {...i} label="Profile" showTint />
                  )}
                  icon={({ tintColor, focused }) => (
                    <AppIcon
                      size={20}
                      name="user"
                      type="feather"
                      color={focused ? colors.primaryColor : tintColor}
                    />
                  )}
                >
                  {/* <Scene key="profile" component={Profile} /> */}
                  <Scene key="businessProfile" component={BusinessProfile} />
                  <Scene key="inviteToBusiness" component={InviteToBusiness} />
                </Scene>
              </Tabs>
            </Modal>
          )}
        </Scene>
      </Router>
    </AuthContext.Provider>
  );
}

const styles = StyleSheet.create({
  tabbar: {
    paddingTop: Constants.statusBarHeight,
    backgroundColor: "transparent",
  },
  indicator: { backgroundColor: colors.primaryColor, height: 3 },
  label: {
    color: colors.primaryColor,
    fontWeight: "600",
    fontSize: 16,
    textTransform: "capitalize",
  },
});
