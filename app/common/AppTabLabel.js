import React from "react";
import { colors } from "../config/colors";
import AppText from "./AppText";

export default function AppTabLabel({ label, focused, tintColor, showTint }) {
  return (
    <AppText
      color={focused ? colors.primaryColor : showTint ? tintColor : "black"}
      center
      fontSize={12}
    >
      {label}
    </AppText>
  );
}
