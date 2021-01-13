import React from "react";
import { View, StyleSheet } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import AppIcon from "../common/AppIcon";
import AppText from "../common/AppText";
import { colors } from "../config/colors";
import { width } from "../config/dimensions";

function Folder({ title, onPress, count, types, subtitle }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onPress}>
        <AppText style={styles.count}>{"0" + String(count).slice(-2)}</AppText>
        <AppIcon
          name={types ? "bookmark" : "folderopen"}
          type={types ? "ionicons" : "antdesign"}
          size={50}
          color={colors.silver}
        />
        <AppText numberOfLines={1} fontSize={14} center>
          {title}
        </AppText>
        {!types && (
          <AppText numberOfLines={1} fontSize={14} color={colors.gray} center>
            {subtitle}
          </AppText>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: width / 3 - 10,
    margin: 5,
    backgroundColor: "white",
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    padding: 10,
    position: "relative",
    elevation: 3,
  },
  count: {
    // position: "absolute",
    fontWeight: "700",
    color: colors.silver,
  },
});

export default Folder;
