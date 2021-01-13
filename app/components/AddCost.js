import React from "react";
import { StyleSheet } from "react-native";
import Screen from "../common/Screen";
import AppScreenHeader from "../common/AppScreenHeader";

import _ from "lodash";
import { colors } from "../config/colors";
import AppListItem from "../common/AppListItem";
import Devider from "../common/Devider";
import { Actions } from "react-native-router-flux";

function AddCost({ gem }) {
  const types = {
    expenses: [
      {
        type: "comission",
        title: "Comisssion",
        onPress: () => handleExpense("Comisssion"),
      },

      {
        type: "travel",
        title: "Travel",
        onPress: () => handleExpense("Travel"),
      },
      {
        type: "certificate",
        title: "Certificate",
        onPress: () => handleExpense("Certificate"),
      },
      { type: "other", title: "Other", onPress: () => handleExpense("Other") },
    ],
    upgrades: [
      {
        type: "cut",
        title: "Cutting",
        onPress: () => handleUpgrade("Cut"),
      },
      { type: "heat", title: "Heat", onPress: () => handleUpgrade("Heat") },
      {
        type: "polish",
        title: "Polish",
        onPress: () => handleUpgrade("Polish"),
      },
      {
        type: "cut_and_polish",
        title: "Cut and Polish",
        onPress: () => handleUpgrade("Cut & Polish"),
      },
      {
        type: "electric",
        title: "Electric",
        onPress: () => handleUpgrade("Electric"),
      },
    ],
  };

  const handleExpense = (type) => {
    Actions.jump("addExpense", { gem, type });
  };
  const handleUpgrade = (type) => {
    Actions.jump("upgradeStone", { gem, type });
  };
  return (
    <Screen header={<AppScreenHeader back>Add Cost</AppScreenHeader>}>
      <Devider text="Expenses" />
      {types.expenses.map((item, ind) => {
        return (
          <AppListItem
            onPress={item.onPress}
            chevron
            key={String(ind)}
            title={item.title}
          />
        );
      })}

      <Devider text="Upgrades" />
      {types.upgrades.map((item, ind) => {
        return (
          <AppListItem
            onPress={item.onPress}
            chevron
            key={String(ind)}
            title={item.title}
          />
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 40,
    paddingHorizontal: 20,
  },
  button: {
    marginVertical: 10,
  },
  row: {
    flexDirection: "row",
  },
  head: {
    color: colors.primaryColor,
    fontSize: 20,
    fontWeight: "500",
    marginBottom: 10,
  },
});

export default AddCost;
