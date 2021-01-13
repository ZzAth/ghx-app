import React, { useEffect, useState } from "react";
import { FlatList } from "react-native";
import * as Contacts from "expo-contacts";
import { ListItem } from "react-native-elements";

export default function ContactsList({ onPress }) {
  const [list, setList] = useState([]);
  useEffect(() => {
    (async () => {
      const { status } = await Contacts.requestPermissionsAsync();
      if (status === "granted") {
        const { data } = await Contacts.getContactsAsync({
          fields: [Contacts.Fields.PhoneNumbers],
        });

        if (data.length > 0) {
          setList(data);
        }
      }
    })();
  }, []);

  return (
    <FlatList
      data={list}
      keyExtractor={({ id }) => id}
      renderItem={({ item }) => {
        if (item.phoneNumbers) {
          return (
            <ListItem onPress={() => onPress(item)} bottomDivider>
              <ListItem.Content>
                <ListItem.Title>{item.name}</ListItem.Title>
                <ListItem.Subtitle>
                  {item.phoneNumbers[0].number}
                </ListItem.Subtitle>
              </ListItem.Content>
            </ListItem>
          );
        }
      }}
    />
  );
}
