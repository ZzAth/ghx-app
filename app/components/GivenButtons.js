import React from "react";
import { StyleSheet } from "react-native";
import AppShadeBlock from "../common/AppShadeBlock";
import AppLabelButton from "../common/AppLabelButton";

function GivenButtons({ onPress }) {
  return (
    <AppShadeBlock style={styles.container}>
      <AppLabelButton
        onPress={onPress.handleGivenEdit}
        title="Edit Given"
        icon={{ name: "circle-edit-outline", type: "material-community" }}
      />

      <AppLabelButton
        onPress={onPress.handleGivenReturn}
        title="Take Return"
        icon={{ name: "exclamationcircleo", type: "antdesign" }}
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

export default GivenButtons;
