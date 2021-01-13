import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import Screen from "../../common/Screen";
import AppInput from "../../common/AppInput";
import AppText from "../../common/AppText";
import { colors } from "../../config/colors";
import AppButton from "../../common/AppButton";
import Logo from "../../common/Logo";
import { Formik } from "formik";
import * as Yup from "yup";
import useAuth from "../../hooks/useAuth";
import { width } from "../../config/dimensions";
import { Actions } from "react-native-router-flux";

function SignUp() {
  const [disabled, setDisabled] = useState(false);
  const [form, setForm] = useState({});
  const auth = useAuth();
  const validationSchema = Yup.object().shape({
    name: Yup.string().min(3).required().label("Name"),
    phone: Yup.string().required().label("Phone number"),
    business: Yup.string().required().label("Business name"),
    email: Yup.string().email().label("Email"),
  });
  const [formTouched, setFormtouched] = useState(false);
  const handleSubmit = async ({ name, phone, email, business }) => {
    setFormtouched(true);
    setDisabled(true);

    if (form.size && form.reason && form.foundon) {
      const user = await auth.requestInvite({
        name,
        phone,
        email,
        business,
        size: form.size,
        reason: form.reason,
        foundon: form.foundon,
      });
    }
    setDisabled(false);
  };

  const sizeList = ["1", "2 - 5", "5 - 10", "10+"];
  const reason = [
    "Manage inventory",
    "Track purchases",
    "Track sales",
    "Improve sales",
    "Track Payments",
    "Collaborate with team",
  ];
  const foundon = ["Friend suggestion", "App store", "WhatsApp", " Website"];
  const handleChangex = (name, value) => {
    setForm({ ...form, [name]: value });
  };

  return (
    <Screen style={styles.container}>
      <View style={styles.xcontainer}>
        <View style={styles.content}>
          <Logo />
          <Formik
            initialValues={{
              name: "",
              phone: "",
              password: "",
              size: "",
              business: "",
              reason: "",
              foundon: "",
            }}
            onSubmit={handleSubmit}
            validationSchema={validationSchema}
          >
            {({
              handleChange,
              handleSubmit,
              errors,
              setFieldTouched,
              touched,
            }) => (
              <React.Fragment>
                <AppText
                  text="Get an invite"
                  style={styles.signUp}
                  color={colors.primaryColor}
                />
                <AppInput
                  // label="Name"
                  icon={{ name: "user", type: "feather" }}
                  onChangeText={handleChange("name")}
                  onBlur={() => setFieldTouched("name")}
                  helper={touched.name && errors.name}
                  placeholder="Name | Nickname"
                />
                <AppInput
                  // label="Phone Number"
                  icon={{ name: "mobile1", type: "antdesign" }}
                  onChangeText={handleChange("phone")}
                  onBlur={() => setFieldTouched("phone")}
                  helper={touched.phone && errors.phone}
                  placeholder="Phone number"
                  keyboardType="phone-pad"
                />
                <AppInput
                  // label="Phone Number"
                  icon={{ name: "envelope-o", type: "font-awesome" }}
                  onChangeText={handleChange("email")}
                  onBlur={() => setFieldTouched("email")}
                  helper={touched.email && errors.email}
                  placeholder="Email"
                  keyboardType="email-address"
                />

                <AppInput
                  icon={{ name: "diamond" }}
                  onChangeText={handleChange("business")}
                  onBlur={() => setFieldTouched("business")}
                  helper={touched.business && errors.business}
                  placeholder="Business name"
                />
                <AppInput
                  noIcon
                  onPress={() =>
                    Actions.jump("answers", {
                      header: "What's the size of your team",
                      list: sizeList,
                      namex: "size",
                      onPress: handleChangex,
                      selected: form.size,
                    })
                  }
                  editable={false}
                  containerStyle={{ marginTop: 20 }}
                  label="What's the size of your team?"
                  helper={formTouched && !form.size && `Field is required`}
                  keyboardType="number-pad"
                  inputStyle={{ fontSize: 17 }}
                  value={form.size?.join(", ")}
                />

                <AppInput
                  noIcon
                  onPress={() =>
                    Actions.jump("answers", {
                      header: "What do you expect to use Gemlog for ?",
                      list: reason,
                      multiSelect: true,
                      namex: "reason",
                      onPress: handleChangex,
                      selected: form.reason,
                    })
                  }
                  editable={false}
                  inputStyle={{ fontSize: 17 }}
                  containerStyle={{ marginTop: 10 }}
                  label="What do you expect to use Gemlog for?"
                  helper={formTouched && !form.reason && `Field is required`}
                  value={form.reason?.join(", ")}
                />
                <AppInput
                  noIcon
                  onPress={() =>
                    Actions.jump("answers", {
                      header: "How did you find out about Gemlog ?",
                      list: foundon,
                      namex: "foundon",
                      onPress: handleChangex,
                      selected: form.foundon,
                    })
                  }
                  editable={false}
                  inputStyle={{ fontSize: 17 }}
                  containerStyle={{ marginTop: 10 }}
                  label="How did you find out about Gemlog?"
                  icon={{ name: "diamond" }}
                  helper={formTouched && !form.foundon && `Field is required`}
                  value={form.foundon?.join(", ")}
                />

                <View style={styles.buttonContainer}>
                  <AppButton
                    text="Request"
                    onPress={handleSubmit}
                    disabled={disabled}
                  />
                  {/* <AppButton
                    onPress={handleSignin}
                    containerStyle={styles.signIn}
                    text="Sign In"
                  /> */}
                  {/* <Button title="Forgotten Password?" /> */}
                </View>
              </React.Fragment>
            )}
          </Formik>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  xcontainer: {
    flex: 1,
    justifyContent: "center",
  },
  content: {
    padding: 20,
    width: width,
    justifyContent: "center",
  },
  glog: {
    color: colors.primaryColor,
    fontSize: 30,
    fontWeight: "700",
  },
  signUp: {
    fontSize: 40,
    marginTop: 20,
    marginVertical: 10,
  },
  buttonContainer: {
    marginVertical: 20,
  },
  signIn: {
    marginTop: 10,
    backgroundColor: colors.yellow,
  },
});

export default SignUp;
