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
import moment from "moment";
import { Fragment } from "react";

function EditExpenseForm({ gem, type: category, item }) {
  const { currentUser } = useAuth();
  const [model, setModel] = useState({ visible: false });
  const [form, setForm] = useState(_.cloneDeep({ ...item, type: category }));
  const [disabled, setDisabled] = useState(false);
  const [calendar, setCalendar] = useState(false);

  const { type } = form;
  const handleChange = (name, text) => {
    setForm({ ...form, [name]: text });
  };

  const handleSubmit = async () => {
    setDisabled(true);
    const images = form.imageLinks.map((i) => ({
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

    const res = await api.put("additionalCost", frm);
    if (!res.ok)
      Alert.alert("Something went wrong !", res.originalError.message);

    setTimeout(async () => {
      await uploadImages({ files: form.images, user: currentUser }).then(
        (images) => {
          api.put("additionalCost/updateImages", {
            _id: form._id,
            imageLinks: images,
          });
        }
      );
    }, 500);
    setDisabled(false);
    Actions.jump("gemProfile", {
      gem: {
        ...gem,
        additionalCost: [
          ...gem.additionalCost.filter((i) => i._id !== form._id),
          { ...form, imageLinks: form.imageLinks },
        ],
      },
    });
  };

  const handleRemoveCost = async () => {
    const res = await api.delete("additionalCost", { _id: item._id });
    setDisabled(false);
    if (!res.ok) {
      return Alert.alert(`Unable to remove`, res.originalError.message);
    }

    Actions.jump("gemProfile", {
      gem: {
        ...gem,
        additionalCost: [
          ...gem.additionalCost.filter((i) => i._id !== form._id),
        ],
      },
    });
  };
  const handleRemove = () => {
    Alert.alert("Remove ?", `Are you sure want to remove the ${item.type} ?`, [
      {
        onPress: () => handleRemoveCost(),
        text: "Remove",
        style: "destructive",
      },
      { text: "Cancel" },
    ]);
  };
  return (
    <Fragment>
      <Screen header={<AppScreenHeader back>{category}</AppScreenHeader>}>
        <View style={styles.container}>
          <View style={styles.block}>
            <AppText style={styles.gemName}>{gem.name}</AppText>
            <AppText style={styles.gemName}> | {gem.weight}ct</AppText>
          </View>

          <AppInput
            label="Date"
            onChangeText={(i) => setForm({ ...form, date: i })}
            onPress={() => setCalendar(true)}
            icon={{ name: "user", type: "feather" }}
            placeholder="MM/DD/YYYY"
            value={moment(form.date).format("DD/MM/YYYY")}
          />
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
              onSetImage={(images) => handleChange("imageLinks", images)}
              list={form.imageLinks}
            />
          )} */}

          <AppButton
            containerStyle={{ marginTop: 10 }}
            icon={false}
            disabled={disabled}
            text="Save"
            onPress={handleSubmit}
          />

          <AppButton
            onPress={handleRemove}
            text="Remove "
            noBackgroundStyles
            textStyles={styles.remove}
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
      {calendar && (
        <DatePicker
          date={new Date(form.date || form.createdAt)}
          onChange={(dt) => {
            setForm({ ...form, date: new Date(dt).toDateString() });
            setCalendar(false);
          }}
        />
      )}
    </Fragment>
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
  remove: {
    color: colors.tomato,
    fontWeight: "400",
    margin: 15,
    marginVertical: 30,
  },
});

export default EditExpenseForm;
