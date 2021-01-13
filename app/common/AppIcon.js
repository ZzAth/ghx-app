import React from "react";
import { Icon } from "react-native-elements";

function AppIcon({ name, type, size, color, focused }) {
  return (
    <Icon
      name={name || "home"}
      type={type || "font-awesome"}
      size={size || 30}
      color={color}
    />
  );
}

export default AppIcon;
