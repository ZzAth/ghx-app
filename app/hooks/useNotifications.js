import * as Permissions from "expo-permissions";
import * as Notifications from "expo-notifications";
import api from "../apis/api";
import { useEffect } from "react";
import { Actions } from "react-native-router-flux";
export default function useNotifications() {
  useEffect(() => {
    Notifications.addNotificationResponseReceivedListener((notification) => {
      goto(notification);
    });
  }, []);

  const goto = (notification) => {
    const goto = notification.notification.request.content.data.goto;
    const data = JSON.parse(goto.data);
    const tab = goto.tab;
    const screen = goto.screen;
    if (tab) Actions.jump(tab);
    if (screen) Actions.jump(screen, data);
  };
  const registerNotification = async () => {
    try {
      const { granted } = await Permissions.askAsync(Permissions.NOTIFICATIONS);
      if (!granted) return;

      const token = await Notifications.getExpoPushTokenAsync();

      const resx = await api.put("user", { notificationToken: token.data });
      return token;
    } catch (error) {
      console.log(error);
    }
  };

  const addLocalNotification = async ({
    title = "Gemlog",
    body = " ",
    date = new Date(new Date().getTime() + 1000),
    data,
  }) => {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });
    const ticket = await Notifications.scheduleNotificationAsync({
      content: {
        title: title,
        body: body,
        data,
        sound: true,
      },
      trigger: {
        date: date,
      },
    });
    return ticket;
  };

  const removeLocalNotification = async (token) => {
    try {
      const removed = await Notifications.cancelScheduledNotificationAsync(
        token
      );
      return removed;
    } catch (error) {
      console.log(error);
      return error;
    }
  };

  return {
    registerNotification,
    addLocalNotification,
    removeLocalNotification,
  };
}
