import React, { useState } from "react";
import { StyleSheet } from "react-native";
import { Actions } from "react-native-router-flux";
import api from "../apis/api";
import AppListItem from "../common/AppListItem";
import AppScreenHeader from "../common/AppScreenHeader";
import Screen from "../common/Screen";
import { colors } from "../config/colors";

function FolderList({ list = [], current: curr, gem }) {
  const [current, setCurrent] = useState(curr);
  const [dt, setDt] = useState(gem);
  const select = async (folder) => {
    const res = await api.post("gem/edit", {
      ...gem,
      folder: folder._id || null,
      eventType: folder !== "remove" ? "Move to folder" : "Remove from folder",
    });
    if (!res.ok) {
      return Alert.alert("Something went wrong", res.originalError.message);
    }
    setDt(res.data.gem);
    setCurrent(folder);
  };
  return (
    <Screen
      style={styles.container}
      header={
        <AppScreenHeader
          back
          onBack={() =>
            Actions.jump("gemProfile", { gem: { ...dt, folder: current } })
          }
        >
          Select Folder
        </AppScreenHeader>
      }
    >
      {list.map((li) => {
        return (
          <AppListItem
            key={li._id}
            onPress={() => select(li)}
            title={li.title || false}
            subtitle={li.note || false}
            titleStyle={styles.titleStyle}
            subtitleLines={1}
            titleLines={1}
            subtitleStyle={styles.subtitleStyle}
            checked={li._id === current?._id}
          />
        );
      })}

      <AppListItem
        onPress={() => select("remove")}
        title={"Remove from folder"}
        subtitleStyle={styles.subtitleStyle}
        noBottomDivider
        titleStyle={{ color: colors.tomato }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {},
  titleStyle: {
    fontWeight: "600",
  },
  subtitleStyle: {
    color: colors.gray,
  },
});

export default FolderList;
