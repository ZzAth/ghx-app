import React, { useState } from "react";
import { StyleSheet, View } from "react-native";

import AppInput from "../common/AppInput";
import AppButton from "../common/AppButton";
import ImageList from "./ImageList";
import AppText from "../common/AppText";
import { colors } from "../config/colors";
import useGems from "../hooks/useGems";
import numberFormat from "../common/numberFormat";
import _ from "lodash";
import api from "../apis/api";
import { Actions } from "react-native-router-flux";
import removeCommas from "../common/removeCommas";
import Screen from "../common/Screen";
import AppScreenHeader from "../common/AppScreenHeader";
import FlatGemCard from "./FlatGemCard";
import Br from "../common/Br";

const formInit = {
  buyer: "",
  amount: "",
};

function SellStone({ gem }) {
  const stone = useGems();
  const [disabled, setDisabled] = useState(false);
  const [form, setForm] = useState(_.cloneDeep(formInit));
  const { name, weight, value } = gem;
  const { buyer, amount } = form;

  const handleSubmit = async () => {
    setDisabled(true);
    const res = await api.post("sale", {
      gem,
      ...form,
      amount: removeCommas(form.amount),
    });
    if (!res.ok) {
      setDisabled(true);
      return console.log(res.originalError.message);
    }
    Actions.pop();
    Actions.pop();
    Actions.jump("sales");
    setDisabled(true);
  };
  return (
    <Screen header={<AppScreenHeader back>Sell </AppScreenHeader>}>
      <View style={styles.container}>
        <Br />
        <FlatGemCard gem={gem} />
        <Br />
        <Br />
        <Br />
        <AppInput
          onChangeText={(i) => setForm({ ...form, buyer: i })}
          icon={{ name: "user", type: "feather" }}
          placeholder="Buyer"
          value={buyer}
        />
        <AppInput
          onChangeText={(i) => setForm({ ...form, amount: i })}
          value={numberFormat(amount)}
          icon={{ name: "hand-holding-usd", type: "font-awesome-5" }}
          placeholder="Selling Price"
          keyboardType="number-pad"
        />

        <AppButton
          disabled={disabled || !(amount, buyer)}
          onPress={handleSubmit}
          containerStyle={{ marginTop: 10 }}
          icon={false}
          text="Sell"
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 10 },
  name: { fontSize: 20, textAlign: "center", fontWeight: "600" },
  weight: {
    fontSize: 17,
    textAlign: "center",
    fontWeight: "600",
    color: colors.gray,
    marginBottom: 10,
  },
});

export default SellStone;
