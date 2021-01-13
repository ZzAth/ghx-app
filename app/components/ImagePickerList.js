import React, { useState, useRef, createRef } from "react";
import { View, StyleSheet, ActionSheetIOS, Platform } from "react-native";
import ImagePicker from "./ImagePicker";
import useCamera from "../hooks/useCamera";
import { ScrollView } from "react-native-gesture-handler";
import ActionSheet from "react-native-actionsheet";
import useCache from "../hooks/useCache";

function ImagePickerList({ max = 3, onSetImage, list = [] }) {
  const camera = useCamera();
  const scrollView = useRef();
  const cache = useCache();
  const [images, setImages] = useState(list);

  const openCamera = async () => {
    const { thumb, base64 } = await camera.launchCamera();
    if (thumb) {
      const list = [...images, { localUri: thumb }];
      setImages(list);
      onSetImage && onSetImage(list);
    }
  };
  const openLibrary = async () => {
    const { thumb, base64 } = await camera.launchLibrary();
    if (thumb) {
      const list = [...images, { localUri: thumb }];

      setImages(list);
      onSetImage && onSetImage(list);
    }
  };

  const handlePress = async () => {
    if (Platform.OS === "ios") {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: ["Cancel", "Camera", "Library"],
          // destructiveButtonIndex: 2,
          cancelButtonIndex: 0,
        },
        (buttonIndex) => {
          if (buttonIndex === 0) {
            // cancel action
          } else if (buttonIndex === 1) {
            openCamera();
          } else if (buttonIndex === 2) {
            openLibrary();
          }
        }
      );
    } else if (Platform.OS === "android") {
      androidAction.current.show();
    }
  };
  const handleLongPress = (index) => {
    const list = [...images.slice(0, index), ...images.slice(index + 1)];
    setImages(list);
    onSetImage && onSetImage(list);
  };

  const androidAction = createRef();
  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollView}
        horizontal
        showsHorizontalScrollIndicator={false}
        onContentSizeChange={(w) => {
          scrollView.current.scrollToEnd(true);
        }}
      >
        {images.map((image, index) => {
          let local = false;
          cache.isFound(image.localUri).then((found) => {
            if (found === true) {
              local = image.localUri;
            }
          });

          return (
            <ImagePicker
              containerStyle={styles.item}
              key={String(index)}
              image={local ? image.localUri : image.cloudUri || image.localUri}
              onLongPress={() => handleLongPress(index)}
            />
          );
        })}
        {max > images.length && (
          <ImagePicker onPress={handlePress} containerStyle={styles.item} />
        )}
      </ScrollView>
      <ActionSheet
        ref={androidAction}
        // title={'Which one do you like ?'}
        useNativeDriver={true}
        options={["Camera", "Library", "Cancel"]}
        cancelButtonIndex={2}
        destructiveButtonIndex={2}
        onPress={(buttonIndex) => {
          if (buttonIndex === 0) {
            openCamera();
          } else if (buttonIndex === 1) {
            openLibrary();
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  item: {
    marginHorizontal: 5,
  },
});

export default ImagePickerList;
