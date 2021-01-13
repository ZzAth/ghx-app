import * as FileSystem from "expo-file-system";
export default function useCache() {
  const isFound = async (image) => {
    let found = undefined;
    found = await FileSystem.getInfoAsync(image).catch((i) => {});
    if (found !== undefined && found.exists === true) {
      return true;
    }
  };

  const find = async (image) => {
    const found = await FileSystem.getInfoAsync(image);
    if (found !== undefined) {
      return found;
    }
  };

  return { isFound, find };
}
