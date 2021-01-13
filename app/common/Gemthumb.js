import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  ActivityIndicator,
  Image as Img,
} from "react-native";

import AppText from "./AppText";
import { TouchableOpacity } from "react-native-gesture-handler";
import AppIcon from "./AppIcon";
import { colors } from "../config/colors";
import { width } from "../config/dimensions";
import api from "../apis/api";

import useGems from "../hooks/useGems";
import uploadImages from "../apis/uploadImages";
import useAuth from "../hooks/useAuth";
import HeatBadge from "../components/HeatBadge";
import { Image } from "react-native-expo-image-cache";
import useCache from "../hooks/useCache";
import CircleProgress from "./CircleProgress";
import numberFormat from "./numberFormat";

function Gemthumb({ gem, onPress, onLongPress, noShade }) {
  const { currentUser } = useAuth();
  const stone = useGems();
  const cache = useCache();
  const {
    name = "Pink Sapphire",
    shade,
    more,
    weight,
    pieces,
    images,
    value,
  } = gem;
  const [uploadProgress, setUploadProgress] = useState();

  const syncUpgradeImages = () => {
    const upgs = stone.getUpgrades({ gem }).map((i) => i.upgrade);
    for (const upg of upgs) {
      const needUpload = upg.imageLinks.filter(
        (i) => i.localUri && (!i.cloudUri || i.cloudUri === null)
      ).length;

      if (needUpload !== 0) {
        uploadImages({
          files: upg.imageLinks,
          user: currentUser,
          uploadProgress: ({ progress }) => {
            setUploadProgress(progress);
          },
        }).then((images) => {
          api.post("upgrade/updateImages", { ...upg, imageLinks: images });
        });
      }
    }
  };
  const syncStoneImages = () => {
    const needUpload = gem.imageLinks.filter(
      (i) => i.localUri && (!i.cloudUri || i.cloudUri === null)
    ).length;
    if (needUpload !== 0) {
      uploadImages({
        files: gem.imageLinks,
        user: currentUser,
        uploadProgress: ({ progress }) => {
          setUploadProgress(progress);
        },
      }).then((images) => {
        api.post("gem/updateImages", { ...gem, imageLinks: images });
      });
    }
  };

  useEffect(() => {
    syncUpgradeImages();
    syncStoneImages();
  }, []);

  const [local, setLocal] = useState(false);
  cache.isFound(images[0].localUri).then((found) => {
    if (found === true) {
      setLocal(images[0].localUri);
    }
  });

  const progress = Number(images[0].progress) * 100;
  const notCloud = !images[0].cloudUri;
  const uploading = images[0].progress && progress !== 100;
  const notUploaded = images[0].localUri && !images[0].cloudUri;

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onPress}>
        <View>
          {shade && (
            <View style={styles.overlay}>
              <AppIcon name="check" type="feather" color="white" size={50} />
            </View>
          )}
          {gem.isHeated && <HeatBadge />}
          {notCloud && notUploaded && (
            <View>
              {uploading && (
                <CircleProgress
                  containerStyle={{ left: 3, bottom: 3 }}
                  filling={progress}
                  size={30}
                />
              )}
              <Img
                source={{ uri: images[0].localUri }}
                style={styles.image}
                PlaceholderContent={<ActivityIndicator />}
              />
            </View>
          )}

          {!notCloud && !notUploaded && (
            <Image
              style={styles.image}
              uri={images[0].cloudUri}
              PlaceholderContent={<ActivityIndicator />}
            />
          )}
        </View>
        {/* </TouchableHighlight> */}
        <View style={styles.details}>
          <AppText numberOfLines={1} text={name} style={styles.text} />
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <AppText
              numberOfLines={1}
              text={`${weight}ct`}
              style={styles.subText}
            />
            <AppText
              numberOfLines={1}
              text={`${numberFormat(value)}`}
              style={styles.subText}
            />
          </View>

          {more && (
            <View>
              <AppText
                numberOfLines={1}
                text={`Rs. 90,000`}
                style={styles.value}
              />
              <AppText
                numberOfLines={1}
                text={`M izzath bisthamy`}
                style={styles.dealer}
              />
            </View>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // flexGrow: 1,
    width: width / 3 - 10,
    margin: 5,
    backgroundColor: "white",
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
    position: "relative",
  },
  overlay: {
    position: "absolute",
    zIndex: 1,
    height: 90,
    width: 125,
    backgroundColor: "rgba(0,0,0,.2)",
    justifyContent: "center",
    overflow: "hidden",
  },
  shade: {
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    overflow: "hidden",
  },
  image: {
    height: 90,
    width: null,
    resizeMode: "cover",
    backgroundColor: "silver",
    borderTopRightRadius: 5,
    borderTopLeftRadius: 5,
  },
  text: {
    marginTop: 5,
    marginBottom: 3,
    fontWeight: "500",
  },
  details: {
    padding: 5,
    paddingHorizontal: 7,
    paddingBottom: 10,
  },
  subText: {
    color: colors.gray,
  },
  value: {
    fontWeight: "700",
    color: colors.dodgerBlue,
  },
  dealer: {
    fontWeight: "500",
  },
});

export default Gemthumb;
