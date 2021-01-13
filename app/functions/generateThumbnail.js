import * as VideoThumbnails from "expo-video-thumbnails";

export default async function generateThumbnail(uri) {
  return await VideoThumbnails.getThumbnailAsync(uri, {
    time: 15000,
  });
}
