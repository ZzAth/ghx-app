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

const formInit = {
  date: new Date(),
  givingTo: "",
  reminderAt: "",
  note: "",
};
function GiveStone({ gem }) {
  const [disabled, setDisabled] = useState(false);
  const [form, setForm] = useState(cloneDeep(formInit));
  const [calendar, setCalendar] = useState(false);
  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };

  const { addLocalNotification } = useNotifications();
  const handleSubmit = async () => {
    setDisabled(true);
    const reminderAt = moment(form.reminderAt).toDate();

    const frm = {
      ...form,
      gem: { _id: gem._id },
      reminderAt: moment(reminderAt),
    };

    const localNotificationToken = await addLocalNotification({
      body: `Collect ${gem.name} from ${form.givingTo}`,
      date: form.reminderAt,
      data: {
        goto: {
          tab: "given",
          screen: "gemProfile",
          data: JSON.stringify({ gem: { ...gem, status: "Given" } }),
        },
      },
    });

    const res = await api.post("given", { ...frm, localNotificationToken });
    setDisabled(false);
    if (!res.ok) {
      return Alert.alert("Something went wrong !", res.originalError.message);
    }

    Actions.pop();
    Actions.pop();
    Actions.jump("given");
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
            placeholder="Giving to"
            onChangeText={(text) => handleChange("givingTo", text)}
          />
          <Br />
          <AppInput
            editable={false}
            value={
              form.reminderAt &&
              moment(form.reminderAt).format("DD/MM/YYYY - hh:mmA")
            }
            icon={{ name: "notifications", type: "ionicons" }}
            placeholder="Remind on"
            onPress={() => setCalendar(true)}
            label="Remind on"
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
          <AppButton
            disabled={disabled}
            onPress={handleSubmit}
            icon={false}
            text="Give"
          />
        </View>
      </Screen>
      <DatePicker
        isVisible={calendar}
        minimumDate={new Date()}
        mode="datetime"
        date={form.reminderAt}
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

export default GiveStone;
