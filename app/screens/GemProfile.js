import React, { useEffect, useState } from "react";
import { View, StyleSheet, Platform, Alert } from "react-native";
import ImageList from "../components/ImageList";
import DetailBlock from "../components/DetailBlock";
import numberFormat from "../common/numberFormat";
import StockButtons from "../components/StockButtons";
import SoldButtons from "../components/SoldButtons";
import ModelScreen from "../common/ModelScreen";

import Screen from "../common/Screen";
import SellStone from "../components/SellStone";
import { Actions } from "react-native-router-flux";
import useGems from "../hooks/useGems";
import AppScreenHeader from "../common/AppScreenHeader";
import moment from "moment";
import AppIconButton from "../common/AppIconButton";
import HeatBadge from "../components/HeatBadge";
import Showmode from "../components/Showmode";
import { colors } from "../config/colors";
import api from "../apis/api";
import { sum } from "lodash";
import GivenButtons from "../components/GivenButtons";
import useNotifications from "../hooks/useNotifications";

function GemProfile({ gem, navigation }) {
  const notification = useNotifications();
  const stone = useGems();
  const [showmode, setShowmode] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const {
    name,
    pieces,
    weight,
    value,
    lastSold,
    status,
    note,
    lastGiven,
  } = gem;

  const [folders, setFolders] = useState();
  const Sold = status === "Sold";
  const Given = status === "Given";
  const InHand = status === "In Hand";

  const totalCost = stone.findTotalCost({ gem });
  const totalCostSum = sum(
    stone.findTotalCost({ gem }).map((i) => Number(i.cost))
  );

  useEffect(() => {
    load();
    const subscribe = navigation.addListener("willFocus", () => {
      setDisabled(false);
    });
    return () => {
      subscribe.remove();
    };
  }, []);
  const load = async () => {
    await api.get("folder").then((res) => {
      if (res.ok) {
        setFolders(res.data);
      }
    });
  };
  const stock = [
    {
      title: "Name",
      subtitle: name,
      leftIcon: { name: "diamond" },
    },
    {
      title: "Weight",
      subtitle: `${weight} ct`,
      leftIcon: { name: "umbraco", type: "material-community" },
    },
    // {
    //   title: "Pieces",
    //   subtitle: `${pieces} ${pieces === "1" ? "piece" : "pcs"}`,
    //   leftIcon: { name: "water", type: "entypo" },
    //   numberFormat: true,
    // },

    // {
    //   title: "Initial Cost",
    //   subtitle: `Rs. ${numberFormat(amount || 0)}`,
    //   leftIcon: { name: "monetization-on", type: "material" },
    // },
    {
      title: "Cost",
      subtitle: `Rs. ${numberFormat(totalCostSum || 0)}`,
      leftIcon: { name: "monetization-on", type: "material" },
      chevron: totalCost.length > 0,
      onPress: () => {
        Actions.jump("costs", { totalCost, gem });
      },
    },
    {
      title: "Value",
      subtitle: `Rs. ${numberFormat(value || 0)}`,
      leftIcon: { name: "tag", type: "entypo" },
    },
    {
      title: "Certificates",
      leftIcon: { name: "certificate", type: "material-community" },
      chevron: true,
      onPress: () => {
        Actions.jump("certificates", { gem });
      },
    },
    note
      ? {
          title: "Note",
          subtitle: note,
          leftIcon: { name: "comment", type: "material" },
          chevron: true,
          onPress: () => {
            !disabled &&
              Actions.push("note", {
                gem: gem,
                current: gem.folder,
              });
          },
        }
      : false,

    {
      title: "Folder",
      subtitle: gem.folder?.title || "Not assigned",
      leftIcon: { name: "folder", type: "entypo " },
      chevron: !Sold && true,
      onPress: () => {
        if (Sold) return false;
        setDisabled(true);

        if (folders?.length === 0) {
          return Alert.alert(
            "No Folders !",
            "Please create a folder to assign."
          );
        }
        !disabled &&
          Actions.push("folderList", {
            list: folders,
            gem,
            current: gem.folder,
          });
      },
    },
    {
      title: "History",
      // subtitle: upgrades[0]?.type || "No Upgrades",
      leftIcon: { name: "information", type: "material-community" },
      noBottomDivider: true,
      chevron: true,
      onPress: () => {
        setDisabled(true);
        !disabled && Actions.push("upgrades", { gem });
      },
    },
  ];
  const sold = lastSold && [
    {
      title: "Sold Date",
      subtitle: moment(lastSold.date || lastSold.createdAt).format(
        "DD/MM/YYYY"
      ),
      leftIcon: { name: "calendar" },
    },
    {
      title: "Buyer",
      subtitle: lastSold.buyer,
      leftIcon: { name: "user", type: "feather" },
    },
    {
      title: "Sold Amount",
      subtitle: `Rs. ${numberFormat(lastSold.amount)}`,
      leftIcon: { name: "hand-holding-usd", type: "font-awesome-5" },
      numberFormat: true,
    },
  ];
  const given = lastGiven && [
    {
      title: "Given Date",
      subtitle: moment(lastGiven.date || lastGiven.createdAt).format(
        "DD/MM/YYYY"
      ),
      leftIcon: { name: "calendar" },
    },
    {
      title: "Given To",
      subtitle: lastGiven.givingTo,
      leftIcon: { name: "user", type: "feather" },
    },
    {
      title: "Reminder At",
      subtitle: moment(lastGiven.reminderAt).format("DD/MM/YYYY - hh:mmA"),
      leftIcon: { name: "clock", type: "entypo" },
    },
    {
      title: "Notes",
      subtitle: `${lastGiven.note}`,
      leftIcon: { name: "comment", type: "material" },
      numberFormat: true,
    },
  ];

  const [model, setModel] = useState({ visible: false });

  const handleSell = () => {
    Actions.push("sellStone", { gem });
  };
  const handleEdit = () => {
    setDisabled(true);
    !disabled && Actions.push("editStock", { gem });
  };
  const handleSoldEdit = () => {
    setDisabled(true);
    !disabled && Actions.push("editSold", { gem, sold: lastSold });
  };

  const handleCost = () => {
    setDisabled(true);
    !disabled && Actions.push("addCost", { gem });
  };

  const takeReturn = async () => {
    const res = await api.post("sale/return", { sale: lastSold });
    if (!res.ok) {
      return Alert.alert("Something went wrong", res.originalError.message);
    }
    Actions.jump("stones");
  };
  const handleGive = () => {
    Actions.jump("giveStone", { gem });
  };
  const handleReturn = () => {
    Alert.alert("Return", "Are you sure want to take back the stone ?", [
      { text: "Return", style: "destructive", onPress: takeReturn },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  const handleGivenEdit = () => {
    return Actions.jump("editGiven", { gem, given: lastGiven });
  };
  const handleGivenReturn = async () => {
    const takeback = async () => {
      const res = await api.post("given/return", { given: lastGiven });

      await notification.removeLocalNotification(
        lastGiven.notification.localNotificationToken
      );

      if (!res.ok) {
        return Alert.alert("Something went wrong", res.originalError.message);
      }
      Actions.pop();
      Actions.jump("given");
    };

    Alert.alert("Return", "Are you sure want to take back the stone ?", [
      { text: "Return", style: "destructive", onPress: takeback },
      { text: "Cancel", style: "cancel" },
    ]);
  };
  if (!showmode)
    return (
      <Screen
        header={
          <AppScreenHeader
            rightElement={
              <AppIconButton
                name={Platform.OS === "android" ? "share" : "share-apple"}
                type={Platform.OS === "ios" ? "evilicon" : ""}
                size={Platform.OS === "ios" ? 40 : 25}
                onPress={() => setShowmode(!showmode)}
                containerStyle={styles.share}
                color={colors.primaryColor}
              />
            }
            back
            style={{ fontSize: 20 }}
          >
            {gem.name}
          </AppScreenHeader>
        }
      >
        <View style={styles.container}>
          <View style={styles.fireBadge}>
            {gem.isHeated && <HeatBadge size={30} />}
          </View>
          <ImageList images={stone.getImageList({ gem })} />
        </View>
        {InHand && (
          <StockButtons
            onPress={{ handleSell, handleGive, handleEdit, handleCost }}
          />
        )}
        {Given && (
          <GivenButtons onPress={{ handleGivenEdit, handleGivenReturn }} />
        )}
        {Sold && <SoldButtons onPress={{ handleReturn, handleSoldEdit }} />}
        {Sold && <DetailBlock list={sold} />}

        {Given && <DetailBlock list={given} />}
        <DetailBlock list={stock} />

        <ModelScreen
          {...model}
          onDismiss={() => setModel({ visible: false })}
          visible={model.visible}
        >
          {model.body}
        </ModelScreen>
      </Screen>
    );
  else return <Showmode gem={gem} onSet={setShowmode} />;
}

const styles = StyleSheet.create({
  container: {
    margin: 10,
  },
  fireBadge: {
    position: "absolute",
    margin: 5,
    zIndex: 10,
  },
  remove: {
    marginVertical: 5,
  },
});

export default GemProfile;
