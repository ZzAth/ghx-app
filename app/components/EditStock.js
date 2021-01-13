import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import Screen from "../common/Screen";
import AppInput from "../common/AppInput";
import AppScreenHeader from "../common/AppScreenHeader";
import ImagePickerList from "./ImagePickerList";
import AppButton from "../common/AppButton";
import ModelScreen from "../common/ModelScreen";

import _ from "lodash";
import GemList from "./GemList";
import numberFormat from "../common/numberFormat";

import uploadImages from "../apis/uploadImages";
import api from "../apis/api";
import { Actions } from "react-native-router-flux";
import { colors } from "../config/colors";
import useGemActions from "../hooks/useGemActions";
import useAuth from "../hooks/useAuth";
import weightFormat from "../common/weightFormat";
import AppIconButton from "../common/AppIconButton";
import removeCommas from "../common/removeCommas";
import AppText from "../common/AppText";
import Br from "../common/Br";

const stock = {
  name: "",
  weight: "",
  pieces: "1",
  amount: "",
  value: "",
  images: [],
  imageLinks: [],
};

function EditStock({ gem }) {
  const { currentUser, getConfig } = useAuth();
  const actions = useGemActions();
  const inHand = gem.status === "In Hand";

  const [model, setModel] = useState({ visible: false });
  const [form, setForm] = useState(gem);
  const [disabled, setDisabled] = useState(false);
  const [gemList, setGemlist] = useState([]);

  useEffect(() => {
    getConfig((dt) => setGemlist(dt.gemList));
  }, []);
  const handleSubmit = async () => {
    setDisabled(true);
    var uploading = undefined;
    var frm = {
      ...form,
      amount: removeCommas(form.amount),
      pieces: removeCommas(form.pieces),
      weight: removeCommas(form.weight),
      value: removeCommas(form.value),
      imageLinks: form.imageLinks,
    };

    const res = await api.post("gem/edit", frm);
    if (!res.ok) {
      setDisabled(false);
      return Alert.alert("Error", res.originalError.message);
    }

    uploadImages({
      files: form.imageLinks,
      user: currentUser,
      uploadProgress: ({ progress, index }) => {
        const imgs = [
          ...form.imageLinks.slice(0, index),
          { ...form.imageLinks[index], progress },
          ...form.imageLinks.slice(index + 1),
        ];
        uploading = {
          ...res.data.gem,
          imageLinks: [...imgs],
        };
        Actions.jump("gemProfile", {
          gem: uploading,
        });
      },
    }).then((images) => {
      api.post("gem/edit/updateImages", {
        gem: { ...res.data.gem, imageLinks: images },
        event: res.data.event,
      });
    });

    Actions.jump("gemProfile", { gem });

    setDisabled(false);
  };

  return (
    <Screen header={<AppScreenHeader back>Edit Gem</AppScreenHeader>}>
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
          placeholder="Weight"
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
          list={form.imageLinks}
          onSetImage={(images) => {
            setForm({ ...form, imageLinks: images });
          }}
        />
        <AppText style={{ paddingLeft: 10 }}>
          Long press to remove an image
        </AppText>
        <Br />
        <Br />
        <AppButton
          disabled={
            disabled ||
            !(
              form.name &&
              form.weight &&
              form.amount &&
              form.imageLinks.length > 0
            )
          }
          onPress={handleSubmit}
          icon={false}
          text="Save"
        />

        {inHand && (
          <AppButton
            onPress={() => actions.removeGem({ gem })}
            text="Remove this entry"
            noBackgroundStyles
            textStyles={styles.remove}
          />
        )}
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
    padding: 40,
    paddingHorizontal: 20,
  },
  row: {
    flexDirection: "row",
  },
  weightStyle: { flexGrow: 2, marginRight: 5 },
  remove: {
    color: colors.tomato,
    fontWeight: "400",
    margin: 15,
    marginLeft: 0,
    marginVertical: 30,
  },
  fireText: {
    marginTop: -5,
    fontSize: 10,
  },
  fireButton: {
    marginTop: -3,
  },
});

export default EditStock;
