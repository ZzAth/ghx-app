import React from "react";
import { StyleSheet } from "react-native";
import AppShadeBlock from "../common/AppShadeBlock";
import AppLabelButton from "../common/AppLabelButton";

function StockButtons({ onPress }) {
  return (
    <AppShadeBlock style={styles.container}>
      <AppLabelButton
        onPress={onPress.handleSell}
        title="Sell"
        icon={{ name: "checkcircleo", type: "antdesign" }}
      />
      <AppLabelButton
        title="Give"
        icon={{ name: "wifi-tethering", type: "material" }}
        onPress={onPress.handleGive}
      />

      <AppLabelButton
        onPress={onPress.handleCost}
        title="Add Cost"
        icon={{
          name: "shape-circle-plus",
          type: "material-community",
        }}
      />

      <AppLabelButton
        onPress={onPress.handleEdit}
        title="Edit"
        icon={{ name: "circle-edit-outline", type: "material-community" }}
      />
    </AppShadeBlock>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    padding: 10,
  },
});

export default StockButtons;
