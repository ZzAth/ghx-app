import React, { useState } from "react";
import { View, StyleSheet, Alert } from "react-native";
import AppButton from "../common/AppButton";
import AppInput from "../common/AppInput";
import AppScreenHeader from "../common/AppScreenHeader";
import _ from "lodash";
import api from "../apis/api";
import { Actions } from "react-native-router-flux";
import { colors } from "../config/colors";
import Screen from "../common/Screen";

const Header = () => {
  return <AppScreenHeader back> Create Folder</AppScreenHeader>;
};

const formInit = {
  title: "",
  note: "",
};
function AddFolder(props) {
  const [form, setForm] = useState(_.cloneDeep(formInit));
  const [disabled, setDisabled] = useState(false);
  const handleSubmit = async () => {
    setDisabled(true);
    const res = await api.post("folder", form);

    if (!res.ok) {
      setDisabled(false);
      if (res.status === 400) {
        return Alert.alert("Something went wrong", res.data);
      }
      return Alert.alert("Something went wrong", res.originalError.message);
    }
    Actions.pop();
    setDisabled(false);
  };

  const { title, note } = form;
  return (
    <Screen header={<Header />}>
      <View style={styles.container}>
        <AppInput
          label="Folder Name"
          icon={{ name: "folder", type: "entypo" }}
          placeholder="Madagascar"
          containerStyle={styles.inputContainer}
          value={title}
          autoCapitalize="words"
          onChangeText={(text) => setForm({ ...form, title: text })}
          labelStyle={styles.title}
        />
        <AppInput
          label="Subtags"
          icon={{ name: "comment", type: "material" }}
          placeholder="February"
          containerStyle={styles.inputContainer}
          onChangeText={(text) => setForm({ ...form, note: text })}
          value={note}
          autoCapitalize="sentences"
          labelStyle={styles.title}
        />
        <AppButton
          onPress={handleSubmit}
          disabled={disabled || !title}
          text="Create"
        />
      </View>
    </Screen>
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
  title: {
    color: colors.primaryDark,
  },
});

export default AddFolder;
