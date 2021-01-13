import { cloneDeep } from "lodash";
import React, { useState } from "react";
import { Alert } from "react-native";
import { View, StyleSheet } from "react-native";
import { Actions } from "react-native-router-flux";
import api from "../apis/api";
import AppButton from "../common/AppButton";
import AppInput from "../common/AppInput";
import AppScreenHeader from "../common/AppScreenHeader";
import Br from "../common/Br";
import Screen from "../common/Screen";
import ImagePickerList from "./ImagePickerList";

const formInit = {
  reference: "",
  provider: "",
  imageLinks: [],
};

function AddCertificate({ gem }) {
  const [form, setForm] = useState(cloneDeep(formInit));
  const [disabled, setDisabled] = useState(false);

  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };
  const handleSubmit = async () => {
    setDisabled(true);
    const res = await api.post("certificate", { ...form, gem });
    if (!res.ok) {
      setDisabled(false);
      return Alert.alert("Error", res.originalError.message);
    }
    // uploadImages({
    //   files: form.imageLinks,
    //   user: currentUser,
    //   uploadProgress: ({ progress, index }) => {
    //     const imgs = [
    //       ...frm.imageLinks.slice(0, index),
    //       { ...frm.imageLinks[index], progress },
    //       ...frm.imageLinks.slice(index + 1),
    //     ];
    //     uploading = {
    //       ...res.data,
    //       folder,
    //       imageLinks: [...imgs],
    //     };

    //   },
    // }).then((images) => {
    //   api.post("certificates/updateImages", { ...res.data, imageLinks: images });
    // });

    Actions.jump("certificates", {
      gem: { ...gem, certificates: [...gem.certificates, res.data] },
    });
    setDisabled(false);
  };
  return (
    <Screen header={<AppScreenHeader back>Add Certificate</AppScreenHeader>}>
      <View style={styles.container}>
        <AppInput
          placeholder="Reference"
          onChangeText={(text) => handleChange("reference", text)}
          value={form.reference}
        />
        <AppInput
          placeholder="Provider"
          onChangeText={(text) => handleChange("provider", text)}
          value={form.provider}
        />
        <ImagePickerList
          onSetImage={(imageLinks) => setForm({ ...form, imageLinks })}
        />
        <Br />
        <AppButton disabled={disabled} onPress={handleSubmit} text="Save" />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },
});

export default AddCertificate;
