import React, { useEffect, useState } from "react";
import { StyleSheet, FlatList } from "react-native";
import { Actions } from "react-native-router-flux";
import api from "../apis/api";
import AppAddButton from "../common/AppAddButton";
import Gemthumb from "../common/Gemthumb";
import useGems from "../hooks/useGems";

function Stones({ navigation, sold, given }) {
  const [refreshing, setRefresh] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [list, setList] = useState();
  const [solds, setSolds] = useState();
  const [givens, setGivens] = useState();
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
    if (given) {
      const res = await api.get("gem/given");
      if (res.ok) setGivens(res.data);
      return;
    }
    if (sold) {
      const res = await api.get("gem/sold");
      if (res.ok) setSolds(res.data);
      return;
    }
    let res = await api.get("gem/inHand");
    if (res.ok) {
      const fList = res.data;
      setList(fList);
      if (list) {
        return folders[index].map((i) => ({ gem: { ...i } }));
      }
    }
  };
  const handlePress = (ind, gem) => {
    Actions.jump("gemProfile", { gem });
  };

  return (
    <React.Fragment>
      {list && (
        <FlatList
          onRefresh={async () => {
            setRefresh(true);
            await load();
            setRefresh(false);
          }}
          refreshing={refreshing}
          numColumns={3}
          columnWrapperStyle={styles.wrapper}
          data={list}
          keyExtractor={({ _id }) => _id}
          renderItem={({ item, index }) => {
            return (
              <Gemthumb
                key={item._id}
                gem={{ ...item, images: stone.getImageList({ gem: item }) }}
                onPress={() => handlePress(index, item)}
              />
            );
          }}
        />
      )}
      {sold && (
        <FlatList
          onRefresh={async () => {
            setRefresh(true);
            await load();
            setRefresh(false);
          }}
          refreshing={refreshing}
          numColumns={3}
          columnWrapperStyle={styles.wrapper}
          data={solds}
          keyExtractor={({ _id }) => _id}
          renderItem={({ item, index }) => {
            return (
              <Gemthumb
                key={item.gem._id}
                gem={{
                  ...item.gem,
                  images: stone.getImageList({ gem: item.gem }),
                }}
                onPress={() => handlePress(index, item.gem)}
              />
            );
          }}
        />
      )}

      {givens && (
        <FlatList
          onRefresh={async () => {
            setRefresh(true);
            await load();
            setRefresh(false);
          }}
          refreshing={refreshing}
          numColumns={3}
          columnWrapperStyle={styles.wrapper}
          data={givens}
          keyExtractor={({ _id }) => _id}
          renderItem={({ item, index }) => {
            return (
              <Gemthumb
                key={item.gem._id}
                gem={{
                  ...item.gem,
                  images: stone.getImageList({ gem: item.gem }),
                }}
                onPress={() => handlePress(index, item.gem)}
              />
            );
          }}
        />
      )}
      {list && (
        <AppAddButton
          onPress={() => {
            Actions.push("addStock");
          }}
        />
      )}
    </React.Fragment>
  );
}

const styles = StyleSheet.create({
  container: {},
});

export default Stones;
