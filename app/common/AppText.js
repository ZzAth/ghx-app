import React from "react";
import { View, StyleSheet, Text } from "react-native";

function AppText({
  style,
  containerStye,
  text,
  align,
  color,
  numberOfLines,
  fontSize,
  fontWeight,
  children,
  center,
}) {
  return (
    <View style={[containerStye]}>
      <Text
        numberOfLines={numberOfLines}
        style={[
          styles.text,
          { textAlign: align, color, fontSize, fontWeight },
          center && { textAlign: "center" },
          style,
        ]}
      >
        {text}
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
  },
});

export default AppText;
