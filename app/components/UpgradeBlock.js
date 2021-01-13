import React from "react";
import moment from "moment";
import { StyleSheet, View } from "react-native";
import AppShadeBlock from "../common/AppShadeBlock";
import AppText from "../common/AppText";
import numberFormat from "../common/numberFormat";

import { colors } from "../config/colors";
import ImageList from "./ImageList";
export default function UpgradeBlock({
  type,
  cost = 0,
  newWeight,
  createdAt,
  imageLinks,
  note,
}) {
  return (
    <AppShadeBlock style={styles.block}>
      <View style={styles.detail}>
        <View style={styles.det}>
          <AppText style={styles.heading}>{type}</AppText>
          <AppText style={styles.date}>
            {moment(createdAt).format("DD/MM/YYYY")}
          </AppText>
        </View>

        <View style={styles.det}>
          <AppText style={styles.detText}>{(newWeight || "0") + "ct"} </AppText>

          <AppText style={styles.detText}>
            {"Rs. " + numberFormat(cost || 0)}
          </AppText>
        </View>
        <AppText>{note}</AppText>
      </View>
      <ImageList images={imageLinks} />
    </AppShadeBlock>
  );
}
const styles = StyleSheet.create({
  block: {
    backgroundColor: "transparent",
  },
  detail: {
    padding: 10,
  },
  det: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  date: {
    fontSize: 17,
    color: colors.gray,
  },
  detText: {
    fontSize: 16,
    fontWeight: "600",
  },
  heading: {
    fontSize: 22,
    fontWeight: "600",
  },
});
