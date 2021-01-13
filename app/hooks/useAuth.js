import { useContext } from "react";
import { Alert } from "react-native";
import { Actions } from "react-native-router-flux";
import api from "../apis/api";
import AuthContext from "../screens/auth/Context";
import AsyncStorage from "@react-native-community/async-storage";
import decode from "jwt-decode";

export default function useAuth() {
  const { user, setUser } = useContext(AuthContext);

  function signOut() {
    AsyncStorage.removeItem("token");
    setUser(null);
    return true;
  }

  async function signIn({ phone, password }) {
    const res = await api.post("auth", { phone, password });

    if (!res.ok) {
      if (res.status === 403) {
        return Actions.jump("verification", {
          personName: res.data.detail.personName,
          business: res.data.detail.business,
        });
      }
      if (res.status === 400) {
        return Alert.alert("Error", res.data);
      }
      if (res.status === 401) {
        return Alert.alert("Opps...", res.data);
      }
      return Alert.alert("error", res.originalError.message);
    }

    api.setHeader("x-auth-token", res.data.token);
    await AsyncStorage.setItem("token", res.data.token);
    setTimeout(() => {
      setUser(res.data.token);
    }, 500);
    return true;
  }

  async function requestInvite({
    name,
    phone,
    email,
    business,
    size,
    reason,
    foundon,
  }) {
    const res = await api.post("enroll/request", {
      name,
      phone,
      email,
      business,
      size,
      reason,
      foundon,
    });

    if (res.status === 400) {
      return Alert.alert(res.data);
    }
    if (!res.ok) {
      return Alert.alert("Something went wrong", res.originalError.message);
    }

    if (res.data.code === 11000) {
      return Alert.alert("User number already exists...");
    }

    if (res.data.status === "Pending") {
      setTimeout(() => {
        Actions.replace("verification", res.data);
      }, 500);
      return;
    }

    return res.data;
  }

  async function signUp({ name, phone, password, code }) {
    const res = await api.post("enroll", { name, phone, password, code });

    if (res.status === 400) {
      return Alert.alert(res.data);
    }
    if (!res.ok) {
      return Alert.alert("Something went wrong", res.originalError.message);
    }

    if (res.data.code === 11000) {
      return Alert.alert("User number already exists...");
    }

    if (res.data.status === "Pending")
      return Actions.replace("verification", res.data);
    return res.data;
  }

  async function getConfig(callback) {
    const usr = decode(user);
    const config = await api.post("auth/config", { _id: usr._id });
    if (config.ok) {
      callback && callback(config.data);
      return config.data;
    }
    return null;
  }

  const userDetails = user && decode(user);
  return {
    signUp,
    signIn,
    signOut,
    currentUser: user,
    getConfig,
    requestInvite,
    userDetails,
  };
}
