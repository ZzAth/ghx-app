import { cloneDeep } from "lodash";
import React, { useState } from "react";
import { Fragment } from "react";
import { View, StyleSheet } from "react-native";
import AppInput from "../common/AppInput";
import AppScreenHeader from "../common/AppScreenHeader";
import Screen from "../common/Screen";
import DatePicker from "../common/DatePicker";
import moment from "moment";
import AppButton from "../common/AppButton";
import Br from "../common/Br";
import FlatGemCard from "./FlatGemCard";
import api from "../apis/api";
import { Alert } from "react-native";
import { Actions } from "react-native-router-flux";
import useNotifications from "../hooks/useNotifications";

function EditGiveStone({ gem, given }) {
  const reminderAt = moment(given.reminderAt).toDate();

  const [form, setForm] = useState(cloneDeep({ ...given, reminderAt }));
  const [calendar, setCalendar] = useState(false);
  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };

  const { addLocalNotification } = useNotifications();
  const handleSubmit = async () => {
    const reminderAt = moment(form.reminderAt).toDate();

    const frm = {
      ...form,
      gem: { _id: gem._id },
    };

    addLocalNotification({
      body: `Reminder to collect ${gem.name} from ${form.givingTo}`,
      date: form.reminderAt,
    });

    const res = await api.put("given", frm);
    if (!res.ok)
      return Alert.alert("Something went wrong !", res.originalError.message);
    Actions.jump("gemProfile", { gem: { ...gem, lastGiven: res.data } });
  };

  const today = moment().toDate();
  return (
    <Fragment>
      <Screen header={<AppScreenHeader back>Give Stone</AppScreenHeader>}>
        <View style={{ padding: 15 }}>
          <FlatGemCard gem={gem} />
        </View>
        <View style={styles.container}>
          <AppInput
            value={form.givingTo}
            icon={{ name: "user" }}
            label="Giving to"
            placeholder="Giving to "
            onChangeText={(text) => handleChange("givingTo", text)}
          />
          <Br />
          <AppInput
            value={moment(form.reminderAt).format("DD/MM/YYYY - hh:mmA")}
            icon={{ name: "clock", type: "entypo" }}
            placeholder="Remind on"
            editable={false}
            onPress={() => setCalendar(true)}
            label="Remind at"
            onChangeText={(text) => handleChange("remindAt", text)}
          />
          <Br />
          <AppInput
            label="Note"
            value={form.note}
            multiline
            icon={{ name: "comment", type: "material" }}
            placeholder="Note "
            onChangeText={(text) => handleChange("note", text)}
          />
          <Br />
          <Br />
          <AppButton onPress={handleSubmit} icon={false} text="Save" />
        </View>
      </Screen>
      <DatePicker
        isVisible={calendar}
        mode="datetime"
        date={form.reminderAt || today}
        onChange={(dt) => {
          setForm({ ...form, reminderAt: dt });
          setCalendar(false);
        }}
        onCancel={() => setCalendar(false)}
      />
    </Fragment>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },
});

export default EditGiveStone;
