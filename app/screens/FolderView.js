import React, { useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet } from "react-native";
import { Actions } from "react-native-router-flux";
import api from "../apis/api";
import AppButton from "../common/AppButton";
import AppIconButton from "../common/AppIconButton";
import AppScreenHeader from "../common/AppScreenHeader";
import FlatScreen from "../common/FlatScreen";
import Folder from "../components/Folder";
import { colors } from "../config/colors";

const Header = ({ onPressPlus, onPressAll }) => (
  <AppScreenHeader
    leftElement={
      <AppButton
        onPress={onPressAll}
        text="All"
        noBackgroundStyles
        textColor={colors.gray}
      />
    }
    rightElement={
      <AppIconButton
        onPress={onPressPlus}
        name="plus"
        type="antdesign"
        color={colors.gray}
        size={35}
      />
    }
    titleCenter
  >
    Folders
  </AppScreenHeader>
);

function FolderView({ navigation }) {
  const [list, setList] = useState([]);
  const [refreshing, setRefresh] = useState(false);
  useEffect(() => {
    load();
    const subscribe = navigation.addListener("willFocus", () => {
      load();
    });
    return () => {
      subscribe.remove();
    };
  }, []);
  const handlePlus = () => {
    Actions.push("addFolder");
  };
  const handleAll = () => {
    Actions.replace("stocks");
  };

  const load = async (folder) => {
    const res = await api.get("folder");
    if (!res.ok) {
      return Alert.alert("Something went wrong", res.originalError.message);
    }
    setList(res.data);

    if (folder) {
      const list = res.data.find((i) => i._id === folder._id);

      return list.gems.map((i) => ({ gem: { ...i } }));
    }
  };
  const openGemFoler = (folder) => {
    Actions.push("gemFolder", {
      list: folder.gems.map((i) => ({ gem: { ...i } })),
      title: folder.title,
      folder,
      onRefresh: () => load(folder),
    });
  };
  return (
    <FlatScreen
      style={styles.container}
      header={<Header onPressAll={handleAll} onPressPlus={handlePlus} />}
    >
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
        keyExtractor={(i, ind) => {
          return i._id;
        }}
        renderItem={({ item, index }) => {
          return (
            <Folder
              onPress={() => openGemFoler(item)}
              name={item.title}
              count={item.gems.length}
            />
          );
        }}
      />
    </FlatScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.low,
    flexGrow: 1,
  },
});

export default FolderView;
