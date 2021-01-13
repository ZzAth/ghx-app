import { groupBy } from "lodash";
import React, { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";
import { Actions } from "react-native-router-flux";
import api from "../apis/api";
import AppListItem from "../common/AppListItem";
import AppText from "../common/AppText";

const renderItem = ({
  icon = { name: "user", type: "feather", size: 20 },
  title,
  count,
}) => {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
      }}
    >
      <View>
        <AppText
          style={{
            fontSize: 17,
            fontWeight: "700",
            marginLeft: 10,
          }}
        >
          {title}
        </AppText>
      </View>
      <View>
        <AppText
          style={{
            fontSize: 17,
            fontWeight: "400",
            marginLeft: 10,
            color: "gray",
          }}
        >
          {String("0" + count).slice(-2)}
        </AppText>
      </View>
    </View>
  );
};

function GivenByTo({ navigation }) {
  const [list, setList] = useState([]);
  useEffect(() => {
    load();
    const subscribe = navigation.addListener("willFocus", () => {
      load();
    });
    return () => {
      subscribe.remove();
    };
  }, []);

  const load = async () => {
    const res = await api.get("gem/given");
    setList(res.data);
  };

  const groupedBy = groupBy(list, (i) => i.gem.lastGiven?.givingTo);
  const grouped = Object.values(groupedBy);

  const handlePress = (list, givenTo) => {
    const li = list
      .map((i) => i.gem)
      .filter((i) => i.lastGiven.givingTo === givenTo);
    Actions.jump("gemThumbList", {
      load: load,
      list: li,
    });
    return li;
  };

  return (
    <View style={styles.container}>
      {grouped.map((person, ind) => {
        const givenTo = person[0].gem.lastGiven.givingTo;

        return (
          <AppListItem
            onPress={() => handlePress(person, givenTo)}
            chevron
            key={String(ind)}
            renderTitle={renderItem({ title: givenTo, count: person.length })}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
});

export default GivenByTo;
