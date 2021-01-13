import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import ImagePickerList from "./ImagePickerList";
import AppInput from "../common/AppInput";
import AppButton from "../common/AppButton";
import ModelScreen from "../common/ModelScreen";
import _ from "lodash";
import numberFormat from "../common/numberFormat";
import api from "../apis/api";
import uploadImages from "../apis/uploadImages";
import { Actions } from "react-native-router-flux";
import useAuth from "../hooks/useAuth";
import AppText from "../common/AppText";
import { colors } from "../config/colors";
import decode from "jwt-decode";
import removeCommas from "../common/removeCommas";
import weightFormat from "../common/weightFormat";
import Screen from "../common/Screen";
import AppScreenHeader from "../common/AppScreenHeader";
import Br from "../common/Br";

const upgrade = {
  type: "",
  newWeight: "",
  cost: "",
  newValue: "",
  images: [],
  note: "",
};

function UpgradeStone({ gem, type: category }) {
  const { currentUser } = useAuth();
  const [model, setModel] = useState({ visible: false });
  const [form, setForm] = useState(_.cloneDeep({ ...upgrade, type: category }));
  const [disabled, setDisabled] = useState(false);

  const { type, newWeight } = form;

  useEffect(() => {
    if (category === "Heat" || category === "Electric") {
      return setForm({
        ...form,
        newWeight: newWeight || gem.weight,
      });
    }
  }, []);

  const handleChange = (name, text) => {
    setForm({ ...form, [name]: text });
  };
  const handleSubmit = async () => {
    setDisabled(true);
    const images = form.images.map((i) => ({
      localUri: i.localUri,
      createdBy: decode(currentUser)._id,
    }));

    const frm = {
      ...form,
      imageLinks: images,
      newWeight: removeCommas(form.newWeight),
      newValue: removeCommas(form.newValue),
      cost: removeCommas(form.cost),
    };
    delete frm.images;
    const res = await api.post("upgrade", { gem, upgrade: frm });
    if (!res.ok)
      Alert.alert("Something went wrong !", res.originalError.message);

    setTimeout(async () => {
      await uploadImages({ files: form.images, user: currentUser }).then(
        (images) => {
          api.post("upgrade/updateImages", {
            ...res.data.upgrade,
            imageLinks: images,
          });
          setModel({ visible: false });
        }
      );
    }, 500);

    Actions.jump("gemProfile", {
      gem: {
        ...gem,
        events: [
          {
            type: "Upgrade",
            upgrade: { ...form, imageLinks: form.images },
          },
          ...gem.events,
        ],
      },
    });
    setDisabled(false);
  };
  return (
    <Screen header={<AppScreenHeader back>{category}</AppScreenHeader>}>
      <View style={styles.container}>
        <View style={styles.block}>
          <AppText style={styles.gemName}>{gem.name}</AppText>
          <AppText style={styles.gemName}> | {gem.weight}ct</AppText>
        </View>

        <AppInput
          icon={{ name: "umbraco", type: "material-community", size: 35 }}
          placeholder="New Weight"
          onChangeText={(text) => handleChange("newWeight", text)}
          value={weightFormat(form.newWeight)}
          keyboardType="decimal-pad"
        />
        <AppInput
          icon={{ name: "monetization-on", type: "material", size: 30 }}
          onChangeText={(text) => handleChange("cost", text)}
          placeholder={`Cost ${type && "for " + type} `}
          value={numberFormat(form.cost)}
          keyboardType="number-pad"
        />
        <AppInput
          icon={{ name: "comment-text", type: "material-community" }}
          onChangeText={(text) => handleChange("note", text)}
          placeholder="Note"
          value={form.note}
        />
        <ImagePickerList
          onSetImage={(images) => handleChange("images", images)}
        />
        <AppText style={{ paddingLeft: 10 }}>New photo of the gem</AppText>
        <Br />
        <Br />

        <AppButton
          containerStyle={{ marginTop: 10 }}
          icon={false}
          disabled={disabled}
          text="Upgrade"
          onPress={handleSubmit}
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
  block: {
    flexDirection: "row",
    justifyContent: "center",
    margin: 10,
  },
  container: { padding: 10, paddingHorizontal: 20 },
  gemName: {
    fontSize: 20,
    textAlign: "center",
    fontWeight: "500",
    color: colors.primaryColor,
  },
});

export default UpgradeStone;
