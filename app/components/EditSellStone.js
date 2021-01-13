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
import DatePicker from "../common/DatePicker";
import { Fragment } from "react";
import moment from "moment";

function EditSellStone({ gem, sold }) {
  const stone = useGems();
  const [disabled, setDisabled] = useState(false);
  const [form, setForm] = useState(_.cloneDeep(sold));
  const { name, weight } = gem;
  const { buyer, amount } = form;
  const [calendar, setCalendar] = useState(false);

  const handleSubmit = async () => {
    setDisabled(true);
    const res = await api.put("sale", {
      _id: sold._id,
      buyer: form.buyer,
      date: moment(form.date).toDate(),
      amount: removeCommas(form.amount),
    });
    if (!res.ok) {
      setDisabled(true);
      return console.log(res.originalError.message);
    }

    Actions.jump("gemProfile", { gem: { ...gem, lastSold: form } });
    setDisabled(true);
  };

  return (
    <Fragment>
      <Screen
        header={
          <AppScreenHeader back style={{ fontSize: 20 }}>
            Edit Sold
          </AppScreenHeader>
        }
      >
        <View style={styles.container}>
          <AppText style={styles.name}>{name}</AppText>
          <AppText style={styles.weight}>{weight} ct</AppText>
          <ImageList images={stone.getImageList({ gem })} />
          <AppInput
            label="Sold Date"
            onChangeText={(i) => setForm({ ...form, date: i })}
            onPress={() => setCalendar(true)}
            icon={{ name: "user", type: "feather" }}
            placeholder="MM/DD/YYYY"
            editable={false}
            value={moment(form.date).format("DD/MM/YYYY")}
          />
          <AppInput
            label="Buyer"
            onChangeText={(i) => setForm({ ...form, buyer: i })}
            icon={{ name: "user", type: "feather" }}
            placeholder="Buyer"
            value={buyer}
          />
          <AppInput
            label="Selling Price"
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
            text="Save"
          />
        </View>
      </Screen>
      <DatePicker
        date={new Date(form.date || form.createdAt)}
        isVisible={calendar}
        onChange={(dt) => {
          setForm({ ...form, date: new Date(dt).toDateString() });
          setCalendar(false);
        }}
        onCancel={() => setCalendar(false)}
      />
    </Fragment>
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

export default EditSellStone;
