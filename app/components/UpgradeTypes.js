import React from "react";
import { StyleSheet } from "react-native";
import { ListItem } from "react-native-elements";
import AppIcon from "../common/AppIcon";

const list = [
  {
    name: "Cutting",
  },
  {
    name: "Polish",
  },
  {
    name: "Heat",
  },
  {
    name: "Cut & Polish",
  },
  {
    name: "Electric",
  },
];

export default function UpgradeTypes({ onPress, selected }) {
  return list.map((item, ind) => (
    <ListItem
      key={String(ind)}
      onPress={() => onPress(item.name)}
      bottomDivider
    >
      <ListItem.Content>
        <ListItem.Title style={styles.title}>{item.name}</ListItem.Title>
      </ListItem.Content>
      {selected === item.name && <AppIcon name="check" type="ion-icon" />}
    </ListItem>
  ));
}

const styles = StyleSheet.create({
  title: { fontWeight: "500", height: 25 },
});
