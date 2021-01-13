import React from "react";
import { View, StyleSheet } from "react-native";
import AppText from "../common/AppText";
import { colors } from "../config/colors";
import { width } from "../config/dimensions";
import useGems from "../hooks/useGems";
import ImageList from "./ImageList";

const imageLinks = [
  {
    _id: "5fec771c228d3083b59304a4",
    cloudUri:
      "https://glog.s3.amazonaws.com/uploads%2F5facdfc1683bbd350af532fa-1609332505861.jpg",
    createdAt: "2020-12-30T12:48:28.921Z",
    createdBy: "5facdfc1683bbd350af532fa",
    localUri:
      "file:///Users/ZzAth/Library/Developer/CoreSimulator/Devices/892248D9-75EF-475B-8073-5EF23EB55CBF/data/Containers/Data/Application/08B22F18-2C11-4933-B9F6-C684E1094BF1/Library/Caches/ExponentExperienceData/%2540zzath%252FGemlog/ImageManipulator/48CD4256-B5D8-4497-97AB-E634F6507F96.jpg",
  },
  {
    _id: "5fec5e68662c4d742bbe22ad",
    cloudUri:
      "https://glog.s3.amazonaws.com/uploads%2F5facdfc1683bbd350af532fa-1609326181294.jpg",
    createdAt: "2020-12-30T11:03:04.530Z",
    createdBy: "5facdfc1683bbd350af532fa",
    localUri:
      "file:///Users/ZzAth/Library/Developer/CoreSimulator/Devices/892248D9-75EF-475B-8073-5EF23EB55CBF/data/Containers/Data/Application/08B22F18-2C11-4933-B9F6-C684E1094BF1/Library/Caches/ExponentExperienceData/%2540zzath%252FGemlog/ImageManipulator/92B38385-4A1B-418C-A166-74832C029734.jpg",
  },
];

function FlatGemCard({ gem }) {
  const stone = useGems();

  return (
    <View style={styles.container}>
      <View>
        <ImageList
          imageStyle={styles.imageStyle}
          containerStyle={styles.imageList}
          indStyle={styles.ind}
          images={stone.getImageList({ gem })}
        />
      </View>
      <View style={{ marginTop: 20 }}>
        <AppText style={styles.name}>{gem.name}</AppText>
        <AppText style={styles.detail}>{gem.weight}ct</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  imageList: {
    width: 90,
  },
  imageStyle: {
    height: 80,
    width: 90,
  },
  ind: {
    width: 90,
    display: "none",
  },
  container: {
    backgroundColor: "white",

    flexDirection: "row",
  },
  name: {
    fontWeight: "800",
    color: colors.primaryDark,
    fontSize: 17,
    marginLeft: 10,
  },
  detail: {
    marginLeft: 10,
    fontSize: 15,
    marginTop: 5,
    color: colors.gray,
  },
});

export default FlatGemCard;
