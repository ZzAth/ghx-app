import { useEffect } from "react";
import * as ImagePicker from "expo-image-picker";
import * as Permissions from "expo-permissions";
import * as ImageManipulator from "expo-image-manipulator";

import { Alert } from "react-native";

import generateThumbnail from "../functions/generateThumbnail";
import useCache from "./useCache";

export default function useCamera() {
  useEffect(() => {
    askPermission();
  }, []);
  const cache = useCache();
  const askPermission = async () => {
    const { granted } = await Permissions.askAsync(
      Permissions.CAMERA,
      Permissions.CAMERA_ROLL
    );

    if (!granted)
      return Alert.alert(
        "Need Permission",
        "Permission needed to open camera."
      );
  };

  const launchLibrary = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      base64: true,
      // quality: 0.1,
    });

    let thumb = result.uri;

    if (result.type === "video") {
      thumb = (await generateThumbnail(result.uri)).uri;
    }
    console.log((await cache.find(thumb)).size);
    const compressed = await ImageManipulator.manipulateAsync(thumb, [], {
      compress: 0.5,
      format: "jpeg",
    });
    console.log((await cache.find(compressed.uri)).size);
    return { ...result, thumb: compressed.uri };
  };

  const launchCamera = async () => {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      base64: true,
      exif: true,
    });
    let thumb = result.uri;
    // console.log((await cache.find(thumb)).size);
    const compressed = await ImageManipulator.manipulateAsync(thumb, [], {
      compress: 0.6,
      format: "jpeg",
    });

    // console.log((await cache.find(compressed.uri)).size);
    return { ...result, thumb: compressed.uri };
  };
  return { launchLibrary, launchCamera };
}
