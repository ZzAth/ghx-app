import React, { useEffect, useState } from "react";
import { StyleSheet, FlatList } from "react-native";

import Gemthumb from "../common/Gemthumb";
import FlatScreen from "../common/FlatScreen";
import { Actions } from "react-native-router-flux";
import AppScreenHeader from "../common/AppScreenHeader";

import useGems from "../hooks/useGems";
import { colors } from "../config/colors";
import AppAddButton from "../common/AppAddButton";
import AppButton from "../common/AppButton";

function GemFolder({ list: li, onRefresh, title, folder, navigation, sold }) {
  const [list, setList] = useState(li);
  const [refreshing, setRefresh] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const stone = useGems();
  const handlePress = (ind, gem) => {
    setDisabled(true);
    !disabled && Actions.push("gemProfile", { gem });
  };

  useEffect(() => {
    const subscribe = navigation.addListener("willFocus", async () => {
      setDisabled(false);
      setList(await onRefresh());
    });
    return () => {
      subscribe.remove();
    };
  }, []);
  return (
    <FlatScreen style={styles.container}>
      <AppScreenHeader
        back
        rightElement={
          !sold &&
          folder && (
            <AppButton
              onPress={() =>
                Actions.push("editFolder", { folder: { ...folder, title } })
              }
              text="Edit"
              textColor={colors.gray}
              noBackgroundStyles
            />
          )
        }
      >
        {title}
      </AppScreenHeader>
      {sold && (
        <FlatList
          onRefresh={async () => {
            setRefresh(true);
            setList(await onRefresh());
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
                key={item.sales.gem?._id}
                gem={{
                  ...item.sales.gem,
                  images: stone.getImageList({ gem: item.sales.gem }),
                }}
                onPress={() => handlePress(index, item.sales.gem)}
              />
            );
          }}
        />
      )}
      {!sold && (
        <FlatList
          onRefresh={async () => {
            setRefresh(true);
            setList(await onRefresh());
            setRefresh(false);
          }}
          refreshing={refreshing}
          numColumns={3}
          columnWrapperStyle={styles.wrapper}
          data={list}
          keyExtractor={({ _id }) => _id}
          renderItem={({ item, index }) => (
            <Gemthumb
              key={item.gem?._id}
              gem={{
                ...item.gem,
                images: stone.getImageList({ gem: item.gem }),
              }}
              onPress={() => handlePress(index, item.gem)}
            />
          )}
        />
      )}
      {!sold && folder && (
        <AppAddButton
          onPress={() => {
            delete folder.gems;
            Actions.push("addStock", { folder });
          }}
        />
      )}
    </FlatScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
  },
  wrapper: {},
});

export default GemFolder;
