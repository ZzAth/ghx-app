import { captureRef } from "react-native-view-shot";
import objectid from "bson-objectid";
import { PixelRatio } from "react-native";
const targetPixelCount = 1080; // If you want full HD pictures
const pixelRatio = PixelRatio.get();
// pixels * pixelratio = targetPixelCount, so pixels = targetPixelCount / pixelRatio
const pixels = targetPixelCount / pixelRatio;

export default function useSnapshot() {
  const takeSnap = async ({ container }) => {
    const result = await captureRef(container, {
      result: "tmpfile",
      height: pixels,
      width: pixels,
      quality: 1,
      format: "png",
    });
    return result;
  };

  return { takeSnap };
}
