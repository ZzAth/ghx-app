import React from "react";
import { View, StyleSheet } from "react-native";
import addPrecision from "../common/addPrecision";
import AppScreenHeader from "../common/AppScreenHeader";
import Devider from "../common/Devider";
import numberFormat from "../common/numberFormat";
import Screen from "../common/Screen";
import moment from "moment";
import AppText from "../common/AppText";
import { colors } from "../config/colors";
import { TouchableWithoutFeedback } from "react-native-gesture-handler";
import { Actions } from "react-native-router-flux";
import { orderBy } from "lodash";
import useGems from "../hooks/useGems";

const renderItem = (item) => {
  return (
    <View style={styles.item}>
      <View>
        <AppText style={styles.type}>{String(item.type || " ")}</AppText>
        <AppText style={styles.date}>
          {moment(item.createdAt).format("DD/MM/YYYY")}
        </AppText>
      </View>
      <View style={{ maxWidth: "50%" }}>
        <AppText
          style={{ ...styles.cost, textAlign: "right" }}
        >{`Rs. ${addPrecision(
          numberFormat(String(item.cost || " "))
        )}`}</AppText>

        <AppText numberOfLines={1} style={styles.date}>
          {item.note}
        </AppText>
      </View>
    </View>
  );
};
function GemCosts({ gem }) {
  const stone = useGems();
  const totalCost = stone.findTotalCost({ gem });
  const handlePress = (item) => {
    const mode = item.mode;
    if (mode === "added") return false;
    if (mode === "additionalCost")
      return Actions.jump("editExpense", { item, gem, type: item.type });

    if (mode === "upgrade")
      return Actions.jump("editUpgrade", { gem, type: item.type, item });
  };
  return (
    <Screen header={<AppScreenHeader back>Costs</AppScreenHeader>}>
      {orderBy(totalCost, ["createdAt"], "desc").map((item, ind) => {
        return (
          <View key={String(ind)}>
            <TouchableWithoutFeedback onPress={() => handlePress(item)}>
              <Devider />
              {renderItem(item)}
            </TouchableWithoutFeedback>
          </View>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  item: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
  },
  date: {
    fontSize: 15,
    color: colors.gray,
  },
  cost: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.gray,
  },
  type: {
    fontSize: 17,
    fontWeight: "700",

    marginBottom: 5,
  },
});

export default GemCosts;
