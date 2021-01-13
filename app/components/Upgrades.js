import React from "react";
import AppScreenHeader from "../common/AppScreenHeader";
import Screen from "../common/Screen";
import findUpgrades from "./findUpgrades";
import UpgradeBlock from "./UpgradeBlock";

export default function Upgrades({ gem }) {
  const list = findUpgrades({ gem });

  return (
    <Screen>
      <AppScreenHeader back>History</AppScreenHeader>
      {list.map((i, n) => (
        <UpgradeBlock key={String(n)} {...i} />
      ))}
    </Screen>
  );
}
