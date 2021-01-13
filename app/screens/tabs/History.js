import React, { useEffect, useState } from "react";
import { StyleSheet, FlatList } from "react-native";

import { colors } from "../../config/colors";
import Gemthumb from "../../common/Gemthumb";
import FlatScreen from "../../common/FlatScreen";
import { Actions } from "react-native-router-flux";
import AppScreenHeader from "../../common/AppScreenHeader";

import api from "../../apis/api";
import useGems from "../../hooks/useGems";
import useAuth from "../../hooks/useAuth";
import AppIconButton from "../../common/AppIconButton";

function History({ navigation }) {
  const stone = useGems();
  const action = useAuth();
  const [refreshing, setRefresh] = useState(false);
  const [list, setList] = useState([]);
  const [disabled, setDisabled] = useState(false);
  useEffect(() => {
    load();
    const subscription = navigation.addListener("willFocus", () => {
      setDisabled(false);
      load();
    });
    return () => {
      subscription.remove();
    };
  }, []);

  const handlePress = (ind, gem) => {
    setDisabled(true);
    !disabled && Actions.push("gemProfile", { gem });
  };
  const load = async () => {
    const res = await api.get("gem/sold");
    if (res.ok) setList(res.data);
  };
  return (
    <FlatScreen style={styles.container}>
      <AppScreenHeader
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
        Sold
      </AppScreenHeader>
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
        renderItem={({ item, index }) => (
          <Gemthumb
            key={item.gem._id}
            gem={{ ...item.gem, images: stone.getImageList({ gem: item.gem }) }}
            onPress={() => handlePress(index, item.gem)}
          />
        )}
      />
    </FlatScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.low,
    flexGrow: 1,
  },
  wrapper: {
    // justifyContent: "space-between",
  },
});

export default History;
