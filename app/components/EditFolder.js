import React, { useState } from "react";
import { View, StyleSheet, Alert } from "react-native";
import AppButton from "../common/AppButton";
import AppInput from "../common/AppInput";
import AppScreenHeader from "../common/AppScreenHeader";
import FlatScreen from "../common/FlatScreen";
import _ from "lodash";
import api from "../apis/api";
import { Actions } from "react-native-router-flux";
import AppText from "../common/AppText";
import { colors } from "../config/colors";
import moment from "moment";

const Header = ({ title }) => {
  return <AppScreenHeader back> {title}</AppScreenHeader>;
};

function EditFolder({ folder }) {
  const [form, setForm] = useState(_.cloneDeep(folder));
  const [disabled, setDisabled] = useState(false);
  const handleSubmit = async () => {
    setDisabled(true);
    const res = await api.put("folder", form);

    if (!res.ok) {
      setDisabled(false);
      if (res.status === 400) {
        return Alert.alert("Something went wrong", res.data);
      }
      return Alert.alert("Something went wrong", res.originalError.message);
    }

    Actions.jump("gemFolder", {
      title: form.title,
    });
    setDisabled(false);
  };

  const handleRemove = async () => {
    setDisabled(true);
    Alert.alert("Delete ?", "Are you sure want to delete the folder ?", [
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const res = await api.delete("folder", { _id: form._id });
          if (!res.ok) {
            return Alert.alert("Ooopps..", res.originalError.message);
          }
          Actions.jump("folders");
          setDisabled(false);
        },
      },
      {
        text: "Cancel",
      },
    ]);
  };

  const { title, note } = form;
  return (
    <FlatScreen header={<Header title={folder?.title} />}>
      <View style={styles.container}>
        <AppInput
          label="Folder Name"
          icon={{ name: "folder", type: "entypo" }}
          placeholder="eg. 1st Round"
          containerStyle={styles.inputContainer}
          value={title}
          autoCapitalize="words"
          onChangeText={(text) => setForm({ ...form, title: text })}
        />
        <AppInput
          label="Note"
          icon={{ name: "comment", type: "material" }}
          placeholder="Comment about the folder"
          containerStyle={styles.inputContainer}
          onChangeText={(text) => setForm({ ...form, note: text })}
          value={note}
          autoCapitalize="sentences"
        />

        <AppButton
          onPress={handleSubmit}
          disabled={disabled || !title}
          text="Save"
        />

        <AppButton
          onPress={handleRemove}
          text="Remove"
          noBackgroundStyles
          containerStyle={{ marginVertical: 20 }}
          textColor={colors.tomato}
          textStyles={{ fontWeight: "400" }}
        />

        <AppText
          center
          color={colors.gray}
          fontSize={17}
          containerStye={{ marginVertical: 10 }}
        >
          Created on : {moment(folder.createdAt).format("DD/MM/YYYY")}
        </AppText>
      </View>
    </FlatScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    padding: 15,
  },
  inputContainer: {
    marginBottom: 10,
  },
});

export default EditFolder;
