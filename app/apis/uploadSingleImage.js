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

export default async function ({ images, user }) {
  const usr = jwt(user);
  const dones = [];
  let upload = false;

  for (const image of images) {
    if (String(image).indexOf("file://") !== -1) {
      const file = {
        // `uri` can also be a file system path (i.e. file://)
        uri: image,
        name: `${usr._id}-${Date.now()}.jpg`,
        type: "image/jpg",
      };
      const dt = await RNS3.put(file, options).progress((e) =>
        console.log(e.loaded / e.total)
      ); // or console.log(e.percent)
      upload = true;
      dones.push(dt.body.postResponse.location);
    } else {
      dones.push(image);
    }
  }

  return { images: dones, upload };
}
