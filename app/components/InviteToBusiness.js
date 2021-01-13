import { cloneDeep } from "lodash";
import React, { useState } from "react";
import { Alert } from "react-native";
import { View, StyleSheet } from "react-native";
import { Actions } from "react-native-router-flux";
import api from "../apis/api";
import AppButton from "../common/AppButton";
import AppInput from "../common/AppInput";
import AppScreenHeader from "../common/AppScreenHeader";
import AppText from "../common/AppText";

import Br from "../common/Br";
import numberOnly from "../common/numberOnly";
import Screen from "../common/Screen";

const formInit = {
  name: "",
  phone: "",
};
function InviteToBusiness({ business }) {
  const [form, setForm] = useState(cloneDeep(formInit));
  const [disable, setDisabled] = useState(false);
  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };
  const handleSubmit = async () => {
    setDisabled(true);
    const res = await api.post("inviteMember", form);
    setDisabled(false);
    if (!res.ok) {
      Alert.alert("Something went wrong", res.originalError.message);
    }
    Actions.pop();
  };

  const { name, phone } = form;
  const disabled = disable || !(name && phone);
  return (
    <Screen header={<AppScreenHeader back>Invite a member</AppScreenHeader>}>
      <View style={styles.container}>
        <AppText style={{ color: "gray", fontSize: 16 }}>
          Now you can invite members to the team.
        </AppText>

        <Br />
        <AppInput
          value={form.name}
          placeholder="Name"
          icon={{ name: "user", type: "feather" }}
          onChangeText={(text) => handleChange("name", text)}
        />
        <Br />
        <AppInput
          value={numberOnly(form.phone)}
          placeholder="Phone"
          icon={{ name: "phone", type: "feather" }}
          onChangeText={(text) => handleChange("phone", text)}
        />
        <Br />
        <AppButton onPress={handleSubmit} disabled={disabled} text="Invite" />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  help: {
    textAlign: "center",
    marginBottom: 10,
    fontSize: 19,
    color: "gray",
  },
});

export default InviteToBusiness;
