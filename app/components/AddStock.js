import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import Screen from "../common/Screen";
import AppInput from "../common/AppInput";
import AppScreenHeader from "../common/AppScreenHeader";
import ImagePickerList from "./ImagePickerList";
import AppButton from "../common/AppButton";
import ModelScreen from "../common/ModelScreen";

import _, { get } from "lodash";
import GemList from "./GemList";
import numberFormat from "../common/numberFormat";

import uploadImages from "../apis/uploadImages";
import api from "../apis/api";
import { Actions } from "react-native-router-flux";
import useAuth from "../hooks/useAuth";
import decode from "jwt-decode";
import weightFormat from "../common/weightFormat";
import AppIconButton from "../common/AppIconButton";
import { colors } from "../config/colors";
import removeCommas from "../common/removeCommas";

const stock = {
  name: "",
  weight: "",
  pieces: "1",
  amount: "",
  value: "",
  images: [],
  note: "",
  isHeated: false,
};

function AddStock({ folder }) {
  const { currentUser, getConfig } = useAuth();
  const [model, setModel] = useState({ visible: false });
  const [form, setForm] = useState(_.cloneDeep({ ...stock, folder }));
  const [disabled, setDisabled] = useState(false);
  const [gemList, setGemlist] = useState();

  useEffect(() => {
    getConfig((dt) => setGemlist(dt.gemList));
  }, []);

  const handleSubmit = async () => {
    var uploading = undefined;
    setDisabled(true);
    const frm = {
      ...form,
      amount: removeCommas(form.amount),
      pieces: removeCommas(form.pieces),
      weight: removeCommas(form.weight),
      value: removeCommas(form.value),
      folder: folder,
      imageLinks: form.images.map((i) => ({
        localUri: i.localUri,
        createdBy: decode(currentUser)._id,
      })),
    };
    delete frm.images;

    const res = await api.post("gem", frm);
    if (!res.ok) {
      setDisabled(false);
      Alert.alert("Error !", res.originalError.message);
      return console.log(res.originalError.message);
    }
    setTimeout(() => {
      uploadImages({
        files: form.images,
        user: currentUser,
        uploadProgress: ({ progress, index }) => {
          const imgs = [
            ...frm.imageLinks.slice(0, index),
            { ...frm.imageLinks[index], progress },
            ...frm.imageLinks.slice(index + 1),
          ];
          uploading = {
            ...res.data,
            folder,
            imageLinks: [...imgs],
          };
          // Actions.jump("gemProfile", {
          //   gem: uploading,
          // });
        },
      }).then((images) => {
        api.post("gem/updateImages", { ...res.data, imageLinks: images });
      });
    }, 500);
    setDisabled(false);
    Actions.replace("gemProfile", { gem: { ...res.data, folder } });
  };

  return (
    <Screen header={<AppScreenHeader back>Add Gem</AppScreenHeader>}>
      <View style={styles.container}>
        <AppInput
          onPress={() => {
            Actions.push("gemList", {
              list: gemList,
              setGemlist: setGemlist,
              onPress: (item) => {
                setForm({ ...form, name: item });
              },
            });
          }}
          value={form.name}
          editable={false}
          icon={{ name: "diamond" }}
          placeholder="Gem name"
          rightButtons={
            <AppIconButton
              containerStyle={styles.fireButton}
              onPress={() => setForm({ ...form, isHeated: !form.isHeated })}
              name="fire"
              type="material-community"
              color={form.isHeated ? colors.heated : colors.lighGray}
              size={40}
              text={form.isHeated && "Heated"}
              textColor={form.isHeated ? colors.heated : colors.lighGray}
              textStyle={styles.fireText}
            />
          }
        />

        <AppInput
          icon={{ name: "umbraco", type: "material-community", size: 35 }}
          placeholder="Weight in ct"
          keyboardType="decimal-pad"
          onChangeText={(i) => setForm({ ...form, weight: i })}
          value={weightFormat(form.weight)}
        />

        <AppInput
          icon={{ name: "monetization-on", type: "material", size: 30 }}
          placeholder="Initial Cost"
          keyboardType="number-pad"
          value={numberFormat(form.amount)}
          onChangeText={(i) => setForm({ ...form, amount: i })}
        />
        <AppInput
          icon={{ name: "tag", type: "entypo" }}
          placeholder="Value"
          keyboardType="number-pad"
          value={numberFormat(form.value)}
          onChangeText={(i) => setForm({ ...form, value: i })}
        />
        <AppInput
          icon={{ name: "comment", type: "material" }}
          placeholder="Note"
          multiline
          value={form.note}
          onChangeText={(i) => setForm({ ...form, note: i })}
        />

        <ImagePickerList
          onSetImage={(images) => setForm({ ...form, images })}
        />
        <AppButton
          disabled={
            disabled ||
            !(form.name && form.weight && form.amount && form.images.length > 0)
          }
          onPress={handleSubmit}
          icon={false}
          text="Save"
        />
      </View>

      <ModelScreen
        header={model.header}
        onDismiss={() => setModel({ visible: false })}
        visible={model.visible}
        {...model}
      >
        {model.body}
      </ModelScreen>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingHorizontal: 20,
  },
  row: {
    flexDirection: "row",
  },
  weightStyle: { flexGrow: 2, marginRight: 5 },
  fireText: {
    marginTop: -5,
    fontSize: 10,
  },
  fireButton: {
    marginTop: -3,
  },
});

export default AddStock;
