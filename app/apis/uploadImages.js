import { RNS3 } from "react-native-aws3";
import jwt from "jwt-decode";

const options = {
  keyPrefix: "uploads/",
  bucket: "glog",
  region: "us-east-1",
  accessKey: "AKIAZTIX3O5P63B7DC55",
  secretKey: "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",
  successActionStatus: 201,
};

export default async function ({ files = [], user, uploadProgress }) {
  const usr = jwt(user);
  const dones = [];
  for (const image of files) {
    let progress = 0;
    if (!image.cloudUri && (image.uri || image.localUri)) {
      const file = {
        // `uri` can also be a file system path (i.e. file://)
        uri: image.uri || image.localUri,
        name: `${usr._id}-${Date.now()}.jpg`,
        type: "image/jpg",
      };

      const dt = await RNS3.put(file, options).progress((e) => {
        const ind = files.indexOf(image);
        progress = e.loaded / e.total;
        uploadProgress &&
          uploadProgress({ index: ind, progress: e.loaded / e.total });
      }); // or console.log(e.percent)
      dones.push({
        localUri: image.uri || image.localUri,
        cloudUri: dt.body.postResponse.location,
        createdBy: usr._id,
        progress,
      });
    } else {
      dones.push({ ...image, progress });
    }
  }

  return dones;
}
