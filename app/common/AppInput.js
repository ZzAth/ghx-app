import React from "react";
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
} from "react-native";
import { Icon } from "react-native-elements";
import { AutoGrowTextInput } from "react-native-auto-grow-textinput";

import { colors } from "../config/colors";

function AppInput({
  label,
  icon = {},
  placeholder,
  value,
  onChangeText,
  helper,
  autoCorrect = false,
  placeholderTextColor,
  helperStyle,
  inputStyle,
  autoFocus,
  secureTextEntry,
  containerStyle,
  keyboardType,
  returnKeyType,
  onBlur,
  editable,
  chevron,
  rightButtons = [],
  onPress,
  autoCapitalize,
  labelStyle,
  multiline = false,
  noIcon,
  ...rest
}) {
  const {
    name = "home",
    size = 25,
    color = colors.primaryColor,
    type = "font-awesome",
  } = icon;

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={[styles.label, labelStyle]}>{label}</Text>}

      <View style={styles.inputBlock}>
        <View style={styles.flexGrow}>
          <TouchableWithoutFeedback style={[styles.row]} onPress={onPress}>
            <View style={styles.ip}>
              {!noIcon && (
                <Icon name={name} size={size} color={color} type={type} />
              )}
              {!multiline ? (
                <TextInput
                  autoCorrect={autoCorrect}
                  autoFocus={autoFocus}
                  autoCapitalize={autoCapitalize || "none"}
                  style={[
                    {
                      ...styles.input,
                      flexGrow: onPress ? 0 : 1,
                      fontSize: value ? 20 : 17,
                    },
                    inputStyle,
                  ]}
                  placeholder={placeholder}
                  onChangeText={onChangeText}
                  value={value}
                  placeholderTextColor={placeholderTextColor}
                  secureTextEntry={secureTextEntry}
                  keyboardType={keyboardType}
                  returnKeyType={returnKeyType}
                  onBlur={onBlur}
                  enablesReturnKeyAutomatically
                  editable={editable}
                  {...rest}
                />
              ) : (
                <AutoGrowTextInput
                  autoCorrect={autoCorrect}
                  autoFocus={autoFocus}
                  autoCapitalize={autoCapitalize || "none"}
                  multiline={multiline}
                  style={[
                    {
                      ...styles.input,
                      flexGrow: onPress ? 0 : 1,
                      fontSize: value ? 20 : 17,
                      marginVertical: multiline ? 10 : 0,
                      // paddingTop: 15,
                    },
                    inputStyle,
                  ]}
                  placeholder={placeholder}
                  onChangeText={onChangeText}
                  value={value}
                  placeholderTextColor={placeholderTextColor}
                  secureTextEntry={true}
                  keyboardType={keyboardType}
                  returnKeyType={returnKeyType}
                  onBlur={onBlur}
                  enablesReturnKeyAutomatically
                  editable={editable}
                  {...rest}
                />
              )}
              {chevron && (
                <Icon name="chevron-thin-down" type="entypo" color={color} />
              )}
            </View>
          </TouchableWithoutFeedback>
        </View>
        {rightButtons}
      </View>

      {helper && <Text style={[styles.helper, helperStyle]}>{helper}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
  },
  label: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.gray,
  },
  helper: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.tomato,
  },
  row: {
    flexDirection: "row",
  },
  flexGrow: {
    flexGrow: 1,
  },
  inputBlock: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 50,
    backgroundColor: colors.primaryShade,
    marginVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 10,
    flexGrow: 1,
  },
  ip: {
    flexGrow: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    fontSize: 20,
    flexGrow: 1,
    paddingLeft: 10,
    color: colors.black,
  },
});

export default AppInput;
