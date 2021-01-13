import React, { useEffect, useState } from "react";
import { StyleSheet, FlatList, View } from "react-native";

import { colors } from "../../config/colors";
import Gemthumb from "../../common/Gemthumb";
import FlatScreen from "../../common/FlatScreen";
import AppAddButton from "../../common/AppAddButton";
import { Actions } from "react-native-router-flux";
import AppScreenHeader from "../../common/AppScreenHeader";
import api from "../../apis/api";
import useGems from "../../hooks/useGems";
import AppIconButton from "../../common/AppIconButton";
import useAuth from "../../hooks/useAuth";
import Folder from "../../components/Folder";

function Stocks({ navigation }) {
  const action = useAuth();
  const stone = useGems();

  const [refreshing, setRefresh] = useState(false);
  const [list, setList] = useState([]);
  const [isFolder, setIsFolder] = useState(false);
  const [folders, setFolders] = useState([]);
  const [disabled, setDisabled] = useState(false);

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

  const handlePress = (ind, gem) => {
    setDisabled(true);
    !disabled && Actions.push("gemProfile", { gem });
  };
  const load = async (list, index) => {
    const res = await api.get("gem/inhand");
    if (res.ok) {
      const fList = res.data.filter((i) => !i.folder);
      setList(fList);
      const folders = stone.folderize({ list: fList });
      setFolders(folders);
      if (list) {
        return folders[index].map((i) => ({ gem: { ...i } }));
      }
    }
  };

  const folderize = () => {
    setIsFolder(true);
  };
  const normalize = () => {
    setIsFolder(false);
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
    <FlatScreen style={styles.container}>
      <AppScreenHeader
        titleCenter
        style={{ marginLeft: -10 }}
        leftElement={
          <React.Fragment>
            <AppIconButton
              name={"folderopen"}
              onPress={() => {
                Actions.replace("stockFolder");
              }}
              type={"antdesign"}
              size={30}
              color={colors.gray}
              containerStyle={{ paddingHorizontal: 5 }}
            />
            <AppIconButton
              name={isFolder ? "thumbnails" : "list-bullet"}
              onPress={() => {
                isFolder ? normalize() : folderize();
              }}
              type={isFolder ? "foundation" : "foundation"}
              size={30}
              color={colors.gray}
              containerStyle={{
                paddingHorizontal: 5,
                width: 40,
              }}
            />
          </React.Fragment>
        }
        rightElement={
          <AppIconButton
            onPress={() => action.signOut()}
            name="power-settings-new"
            size={35}
            color={colors.gray}
            containerStyle={{ paddingHorizontal: 5 }}
          />
        }
      >
        Gems
      </AppScreenHeader>

      {!isFolder && (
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
      {isFolder && (
        <FlatList
          onRefresh={async () => {
            setRefresh(true);
            await load();
            setRefresh(false);
          }}
          refreshing={refreshing}
          numColumns={3}
          columnWrapperStyle={styles.wrapper}
          data={folders}
          keyExtractor={(i, ind) => {
            return i[0]._id;
          }}
          renderItem={({ item, index }) => {
            return (
              <Folder
                onPress={() => openFolder(item, index)}
                name={item[0].name}
                count={item.length}
                key={item[0]._id}
              />
            );
          }}
        />
      )}
      <AppAddButton
        onPress={() => {
          Actions.push("addStock");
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

export default Stocks;
