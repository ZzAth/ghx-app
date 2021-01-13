import React, { useEffect, useState } from "react";
import { FlatList } from "react-native";
import { StyleSheet } from "react-native";
import { Actions } from "react-native-router-flux";
import AppScreenHeader from "../common/AppScreenHeader";
import FlatScreen from "../common/FlatScreen";
import Gemthumb from "../common/Gemthumb";
import useGems from "../hooks/useGems";

function GemThumbList({ list, load, navigation }) {
  const [refreshing, setRefresh] = useState(false);
  const stone = useGems();
  const givenTo = list[0].lastGiven.givingTo;
  const handlePress = (ind, gem) => {
    Actions.jump("gemProfile", { gem });
  };

  useEffect(() => {
    load();
    const subscription = navigation.addListener("willFocus", () => {
      load();
    });
    return () => {
      subscription.remove();
    };
  }, []);
  return (
    <FlatScreen header={<AppScreenHeader back>{givenTo}</AppScreenHeader>}>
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
    </FlatScreen>
  );
}

const styles = StyleSheet.create({
  container: {},
});

export default GemThumbList;
