import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Image } from "react-native-expo-image-cache";

import AppIcon from "../common/AppIcon";
import { colors } from "../config/colors";

function ImagePicker({ onPress, onLongPress, image, containerStyle }) {
  return (
    <TouchableOpacity onPress={onPress} onLongPress={onLongPress}>
      <View onTouchStart={onPress} style={[styles.container, containerStyle]}>
        {!image && (
          <AppIcon name="camera" color="gray" size={50} type="antdesign" />
        )}
        {image &&
          (image?.localUri ? (
            <Image
              uri={image.localUri}
              defaultSource={{ uri: image.localUri }}
              style={styles.image}
            />
          ) : (
            <Image
              uri={image}
              defaultSource={{ uri: image }}
              style={styles.image}
            />
          ))}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 120,
    width: 120,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "silver",
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    marginVertical: 10,
  },
  image: {
    resizeMode: "cover",
    height: "100%",
    width: "100%",
    borderRadius: 10,
  },
});

export default ImagePicker;
