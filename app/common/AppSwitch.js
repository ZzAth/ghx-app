import React, { useState } from "react";
import { Switch, View, StyleSheet } from "react-native";
import { colors } from "../config/colors";
import AppText from "./AppText";

function AppSwitch({ onChange, label }) {
  const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = (i) => {
    if (!onChange) return;
    onChange && onChange(i);
    setIsEnabled((previousState) => !previousState);
  };
  return (
    <View style={styles.container}>
      <Switch
        trackColor={{ false: "#767577", true: colors.primaryColor }}
        thumbColor={isEnabled ? "#f5dd4b" : "#f4f3f4"}
        ios_backgroundColor="#3e3e3e"
        onValueChange={toggleSwitch}
        value={isEnabled}
        style={styles.switch}
      />
      {label && (
        <AppText
          style={[styles.label, isEnabled && { color: colors.primaryColor }]}
        >
          {label}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row-reverse",
  },
  switch: {
    marginLeft: 5,
  },
  label: {
    color: colors.gray,
    fontSize: 16,
    fontWeight: "600",
  },
});

export default AppSwitch;
