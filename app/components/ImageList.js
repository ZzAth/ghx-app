import React from "react";
import { ActivityIndicator } from "react-native";
import { View } from "react-native";
import { StyleSheet } from "react-native";
import { Icon, Image as Img } from "react-native-elements";
import { Image } from "react-native-expo-image-cache";
import { ScrollView } from "react-native-gesture-handler";
import CircleProgress from "../common/CircleProgress";
import { width } from "../config/dimensions";
import useCache from "../hooks/useCache";

function ImageList({
  images = [],
  showmode,
  containerStyle,
  imageStyle,
  indStyle,
}) {
  const cache = useCache();

  return (
    <ScrollView
      pagingEnabled
      horizontal
      showsHorizontalScrollIndicator={false}
      style={[
        styles.container,
        showmode && { borderBottomLeftRadius: 0, borderBottomRightRadius: 0 },
        containerStyle,
      ]}
      decelerationRate={0}
      persistentScrollbar
      snapToAlignment={"center"}
    >
      {!showmode && images.length > 1 && (
        <View style={[styles.ind, indStyle]}>
          {images.map((i, ind) => (
            <Icon key={String(ind)} name="dot-single" type="entypo" size={30} />
          ))}
        </View>
      )}
      {images.map((img, ind) => {
        let local = false;
        cache.isFound(img.localUri).then(() => {
          local = img.localUri;
        });
        const progress = Number(img.progress) * 100;
        const notCloud = !img.cloudUri;
        const uploading = img.progress && progress !== 100;
        const notUploaded = img.localUri && !img.cloudUri;

        return (
          <View style={{ position: "relative" }} key={String(ind)}>
            {uploading && <CircleProgress filling={progress && progress} />}
            {notCloud && notUploaded && (
              <Img
                key={String(ind)}
                source={{ uri: img.localUri }}
                style={[
                  styles.image,
                  showmode && {
                    borderBottomLeftRadius: 0,
                    borderBottomRightRadius: 0,
                  },
                ]}
                PlaceholderContent={<ActivityIndicator />}
              />
            )}

            {!notCloud && !notUploaded && (
              <Image
                key={String(ind)}
                style={[
                  styles.image,
                  showmode && {
                    borderBottomLeftRadius: 0,
                    borderBottomRightRadius: 0,
                  },
                  imageStyle,
                ]}
                uri={img.cloudUri}
                defaultSource={{ uri: img.localUri }}
                PlaceholderContent={<ActivityIndicator />}
              />
            )}
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  ind: {
    position: "absolute",
    zIndex: 10,
    bottom: 0,
    width: width - 20,
    justifyContent: "center",
    flexDirection: "row",
  },
  container: {
    borderRadius: 10,
    overflow: "hidden",
  },
  image: {
    height: 230,
    width: width - 20,
    borderRadius: 10,
    overflow: "hidden",
  },
});

export default ImageList;
