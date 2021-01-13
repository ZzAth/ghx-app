import React from "react";
import {
  StyleSheet,
  View,
  TouchableHighlight,
  ActivityIndicator,
} from "react-native";
import { colors } from "../config/colors";
import AppText from "./AppText";
import { Icon } from "react-native-elements";

function AppButton({
  onPress,
  text,
  textColor = colors.white,
  icon,
  disabled,
  containerStyle,
  noBackgroundStyles,
  marginHorizontal,
  spinner,
  center,
  textStyles,
  fontWeight,
}) {
  return (
    <TouchableHighlight
      onPress={onPress}
      activeOpacity={0.6}
      underlayColor={!noBackgroundStyles && "#DDDDDD"}
      disabled={disabled || spinner}
      style={[
        !noBackgroundStyles && styles.container,
        (disabled || spinner) && { opacity: 0.6 },
        marginHorizontal && styles.marginHorizontal,
        { paddingHorizontal: 10 },
        containerStyle,
      ]}
    >
      <View
        style={[
          styles.wrapper,
          center && { alignItems: "center", justifyContent: "center" },
        ]}
      >
        {icon && (
          <Icon
            {...icon}
            style={[
              {
                marginRight: 5,
                ...icon?.iconStyle,
              },
            ]}
          />
        )}
        {text && (
          <AppText
            style={[styles.buttonText, textStyles]}
            text={text}
            color={textColor}
            fontWeight={fontWeight}
          />
        )}
        {spinner && (
          <ActivityIndicator
            style={{ marginLeft: 10 }}
            size="small"
            color={colors.black}
          />
        )}
      </View>
    </TouchableHighlight>
  );
}

const styles = StyleSheet.create({
  marginHorizontal: {
    marginHorizontal: 5,
  },
  container: {
    backgroundColor: colors.primaryColor,
    borderRadius: 10,
    height: 40,
    minWidth: 40,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  wrapper: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 20,
    fontWeight: "600",
  },
});

export default AppButton;
