import React, { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { Actions } from "react-native-router-flux";
import api from "../apis/api";
import useGems from "../hooks/useGems";
import Folder from "./Folder";

function Types({ navigation, sold, given }) {
  const [Types, setTypes] = useState();
  const [refreshing, setRefresh] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const stone = useGems();

  useEffect(() => {
    load();
    const subscription = navigation.addListener("willFocus", () => {
      load();
      setDisabled(false);
    });
    return () => {
      subscription.remove();
    };
  }, []);

  const load = async (list, index) => {
    if (sold) {
      const res = await api.get("gem/sold");
      if (res.ok) {
        const fList = res.data.map((i) => i.gem);
        const Types = stone.folderize({ list: fList });
        setTypes(Types);
        if (list) {
          return Types[index].map((i) => ({ gem: { ...i } }));
        }
      }
      return;
    }

    if (given) {
      const res = await api.get("gem/given");
      if (res.ok) {
        const fList = res.data.map((i) => i.gem);
        const Types = stone.folderize({ list: fList });
        setTypes(Types);
        if (list) {
          return Types[index].map((i) => ({ gem: { ...i } }));
        }
      }
      return;
    }

    const res = await api.get("gem/inhand");
    if (res.ok) {
      const fList = res.data;
      const Types = stone.folderize({ list: fList });
      setTypes(Types);
      if (list) {
        return Types[index].map((i) => ({ gem: { ...i } }));
      }
    }
  };
  const openFolder = (list, index) => {
    setDisabled(true);
    !disabled &&
      Actions.push("gemFolder", {
        onRefresh: () => load(list, index),
        list: list.map((i) => ({ gem: { ...i } })),
        title: list[0].name,
      });
  };
  return (
    <React.Fragment>
      <FlatList
        onRefresh={async () => {
          setRefresh(true);
          await load();
          setRefresh(false);
        }}
        refreshing={refreshing}
        numColumns={3}
        columnWrapperStyle={styles.wrapper}
        data={Types}
        keyExtractor={(i, ind) => {
          return i[0]._id;
        }}
        renderItem={({ item, index }) => {
          return (
            <Folder
              onPress={() => openFolder(item, index)}
              title={item[0].name}
              count={item.length}
              key={item[0]._id}
              types
            />
          );
        }}
      />
    </React.Fragment>
  );
}

const styles = StyleSheet.create({
  container: {},
});

export default Types;
