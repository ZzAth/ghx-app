import React, { useEffect, useState } from "react";
import { Alert, StyleSheet } from "react-native";
import { Avatar, ListItem } from "react-native-elements";
import { Actions } from "react-native-router-flux";
import api from "../apis/api";

import AppButton from "../common/AppButton";
import AppIconButton from "../common/AppIconButton";
import AppInput from "../common/AppInput";
import AppScreenHeader from "../common/AppScreenHeader";
import Screen from "../common/Screen";
import { colors } from "../config/colors";
import useAuth from "../hooks/useAuth";
import nameImages from "./nameImages";

function GemList({ onPress, list: li = [], setGemlist }) {
  const { getConfig } = useAuth();
  const [list, setList] = useState(li);
  const [edit, setEdit] = useState(false);
  const [add, setAdd] = useState();

  useEffect(() => {
    if (list.length === 0) {
      getConfig((dt) => setList(dt.gemList));
    }
  }, []);

  const deleteName = (ind) => {
    Alert.alert(`Delete`, `Are you sure want to delete ${list[ind].name} ?`, [
      {
        onPress: () => {
          setList([...list.slice(0, ind), ...list.slice(ind + 1)]);
          updateList([...list.slice(0, ind), ...list.slice(ind + 1)]);
        },
        text: "Delete",
        style: "destructive",
      },
      {
        text: "Cancel",
        style: "cancel",
      },
    ]);
  };
  const addName = () => {
    setList([{ name: add, icon: "diamond" }, ...list]);
    updateList([{ name: add, icon: "diamond" }, ...list]);
  };
  const updateList = async (list) => {
    const res = await api.put("config", { gemList: list });
    if (!res.ok) {
      return Alert.alert("Something went wrong", res.originalError.message);
    }
    setGemlist(list);
  };

  return (
    <Screen
      header={
        <AppScreenHeader
          back={!edit}
          rightElement={
            <React.Fragment>
              {!edit && (
                <AppIconButton
                  name="setting"
                  type="antdesign"
                  size={30}
                  color={colors.primaryDark}
                  containerStyle={{ paddingLeft: 10 }}
                  onPress={() => setEdit(true)}
                />
              )}
              {edit && (
                <AppButton
                  onPress={() => setEdit(false)}
                  text="Done"
                  noBackgroundStyles
                  textColor={colors.primaryDark}
                  containerStyle={{ paddingHorizontal: 10 }}
                />
              )}
            </React.Fragment>
          }
          style={{ flexGrow: 1 }}
        >
          {edit ? "Edit List" : "Gem List"}
        </AppScreenHeader>
      }
    >
      {list.map((item, ind) => {
        return (
          <React.Fragment key={String(ind)}>
            {edit && ind === 0 && (
              <ListItem bottomDivider>
                <ListItem.Content>
                  <AppInput
                    autoCapitalize="words"
                    onChangeText={(text) => setAdd(text)}
                    icon={{ name: "plus" }}
                    containerStyle={styles.input}
                    rightButtons={
                      <AppButton
                        onPress={addName}
                        containerStyle={styles.adddButton}
                        text="Add"
                      />
                    }
                  />
                </ListItem.Content>
              </ListItem>
            )}
            <ListItem
              onPress={() => {
                onPress(item.name);
                Actions.pop();
              }}
              // bottomDivider
              // topDivider
            >
              <Avatar
                icon={
                  item.icon && {
                    name: item.icon,
                    type: item.type || "font-awesome",
                    color: colors.primaryColor,
                    size: 30,
                  }
                }
                source={
                  item.avatar_url &&
                  nameImages.find((i) => i.name === item.name).avatar_url
                }
              />
              <ListItem.Content>
                <ListItem.Title style={{ fontWeight: "500" }}>
                  {item.name}
                </ListItem.Title>
              </ListItem.Content>
              {edit && (
                <AppIconButton
                  onPress={() => {
                    deleteName(ind);
                  }}
                  name="minuscircle"
                  type="antdesign"
                  size={20}
                  color={colors.tomato}
                />
              )}
            </ListItem>
          </React.Fragment>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  adddButton: {
    paddingHorizontal: 15,
  },
  input: {
    margin: 0,
    width: "100%",
    marginBottom: 10,
  },
});

export default GemList;
