import React, { useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet } from "react-native";
import { Actions } from "react-native-router-flux";
import api from "../apis/api";
import AppButton from "../common/AppButton";
import AppIconButton from "../common/AppIconButton";
import AppScreenHeader from "../common/AppScreenHeader";
import Folder from "../components/Folder";
import { colors } from "../config/colors";

function Folders({ navigation, sold }) {
  const [list, setList] = useState([]);
  const [solds, setSolds] = useState([]);
  const [refreshing, setRefresh] = useState(false);
  const [disabled, setDisabled] = useState(false);
  useEffect(() => {
    load();
    const subscribe = navigation.addListener("willFocus", () => {
      setDisabled(false);
      load();
    });
    return () => {
      subscribe.remove();
    };
  }, []);
  const handlePlus = () => {
    Actions.push("addFolder");
  };

  const load = async (folder) => {
    if (sold) {
      const res = await api.get("folder/sold");
      if (!res.ok) {
        return Alert.alert("Something went wrong", res.originalError.message);
      }
      setSolds(res.data);
      if (folder) {
        const list = res.data.find((i) => i._id === folder._id);
        return list.sales.map((i) => ({ sales: { ...i } }));
      }
      return;
    }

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
    setDisabled(true);
    if (sold) {
      !disabled &&
        Actions.push("gemFolder", {
          list: folder.sales.map((i) => ({ sales: { ...i } })),
          title: folder.title,
          folder,
          sold,
          onRefresh: () => load(folder),
        });
      return false;
    }

    !disabled &&
      Actions.push("gemFolder", {
        list: folder.gems.map((i) => ({ gem: { ...i } })),
        title: folder.title,
        folder,
        onRefresh: () => load(folder),
      });
  };
  return (
    <React.Fragment>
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
              <Folder
                onPress={() => openGemFoler(item)}
                title={item.title}
                subtitle={item.note}
                count={item.sales.length}
              />
            );
          }}
        />
      )}
      {!sold && (
        <FlatList
          onRefresh={async () => {
            setRefresh(true);
            await load();
            setRefresh(false);
          }}
          ListHeaderComponent={
            <AppScreenHeader
              rightElement={
                <AppIconButton
                  onPress={handlePlus}
                  name="plus"
                  type="antdesign"
                  color={colors.gray}
                  size={35}
                />
              }
            ></AppScreenHeader>
          }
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
                title={item.title}
                subtitle={item.note}
                count={item.gems.length}
              />
            );
          }}
        />
      )}
    </React.Fragment>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.low,
    flexGrow: 1,
  },
});

export default Folders;
