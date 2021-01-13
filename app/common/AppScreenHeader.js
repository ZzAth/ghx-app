import React from "react";
import { StyleSheet, View } from "react-native";
import { Actions } from "react-native-router-flux";

import AppIconButton from "./AppIconButton";
import AppText from "./AppText";

function AppScreenHeader({
  children,
  style,
  leftElement,
  rightElement,
  back,
  onBack,
  titleCenter,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.btnLeft}>
        {back && (
          <AppIconButton
            containerStyle={{ paddingLeft: 0 }}
            onPress={() => {
              if (onBack) return onBack();
              Actions.pop();
            }}
            color="black"
            name="keyboard-arrow-left"
          />
        )}
        {leftElement}
      </View>
      <View style={styles.headContainer}>
        <AppText
          numberOfLines={1}
          style={[
            styles.header,
            style,
            titleCenter && {
              textAlign: "center",
            },
          ]}
        >
          {children}
        </AppText>
      </View>
      <View style={styles.btnRight}>{rightElement}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  headContainer: {
    flexGrow: 1,
    maxWidth: "60%",
  },
  btnLeft: {
    width: 90,
    alignItems: "flex-start",
  },
  btnRight: {
    width: 90,
    alignItems: "flex-end",
  },
  leftElement: {
    flexDirection: "row",
  },
  rightElement: {
    flexDirection: "row",
  },
  header: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 5,
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
});

export default AppScreenHeader;
