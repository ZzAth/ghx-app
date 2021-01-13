import React from "react";
import { View, Text } from "react-native";

const AdditionalCost = () => {
  const types = [
    {
      expenses: [
        { type: "comission", title: "Comisssion" },
        { type: "certificate", title: "Certificate" },
        { type: "travel", title: "Travel" },
        { type: "other", title: "Other" },
      ],
      upgrades: [
        { type: "cut", title: "Cut" },
        { type: "heat", title: "Heat" },
        { type: "polish", title: "Polish" },
        { type: "cut_and_polish", title: "Cut and Polish" },
        { type: "electric", title: "Electric" },
      ],
    },
  ];
  return (
    <View>
      <Text></Text>
    </View>
  );
};

export default AdditionalCost;
