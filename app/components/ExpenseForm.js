import React, { useState } from "react";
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
import Screen from "../common/Screen";
import AppScreenHeader from "../common/AppScreenHeader";

const upgrade = {
  type: "",
  cost: "",
  note: "",
  images: [],
  imageLinks: [],
};

function ExpenseForm({ gem, type: category }) {
  const { currentUser } = useAuth();
  const [model, setModel] = useState({ visible: false });
  const [form, setForm] = useState(_.cloneDeep({ ...upgrade, type: category }));
  const [disabled, setDisabled] = useState(false);

  const { type } = form;
  const handleChange = (name, text) => {
    setForm({ ...form, [name]: text });
  };

  const handleSubmit = async () => {
    setDisabled(true);
    const images = form?.images.map((i) => ({
      localUri: i.localUri,
      createdBy: decode(currentUser)._id,
    }));

    const frm = {
      ...form,
      imageLinks: images,
      type: form.otherType || form.type,
      cost: removeCommas(form.cost),
    };
    delete frm.images;

    const res = await api.post("additionalCost", { gem, additionalCost: frm });
    if (!res.ok)
      Alert.alert("Something went wrong !", res.originalError.message);

    setTimeout(async () => {
      await uploadImages({ files: form.images, user: currentUser }).then(
        (images) => {
          api.post("additionalCost/updateImages", {
            ...res.data.additionalCost,
            imageLinks: images,
          });
          setModel({ visible: false });
        }
      );
    }, 500);

    Actions.pop();
    Actions.pop();
    Actions.jump("costs", {
      gem: {
        ...gem,
        additionalCost: [
          ...gem.additionalCost,
          { ...form, imageLinks: form.images },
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
        {type === "Other" && (
          <AppInput
            icon={{ name: "star", type: "antdesign" }}
            placeholder="Cost type"
            onChangeText={(text) => handleChange("otherType", text)}
            value={form.otherType}
          />
        )}
        <AppInput
          icon={{ name: "monetization-on", type: "material", size: 30 }}
          onChangeText={(text) => handleChange("cost", text)}
          placeholder={`Cost `}
          value={numberFormat(form.cost)}
          keyboardType="number-pad"
        />
        <AppInput
          icon={{ name: "comment-text", type: "material-community" }}
          onChangeText={(text) => handleChange("note", text)}
          placeholder="Note"
          value={form.note}
          multiline
        />
        {/* {type === "Certificate" && (
          <ImagePickerList
            onSetImage={(images) => handleChange("images", images)}
          />
        )} */}

        <AppButton
          containerStyle={{ marginTop: 10 }}
          icon={false}
          disabled={disabled}
          text="Add Cost"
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

export default ExpenseForm;
