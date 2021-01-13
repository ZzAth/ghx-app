import React from "react";
import { Modal, View } from "react-native";
import AppScreenHeader from "./AppScreenHeader";
import Screen from "./Screen";
import Constants from "expo-constants";
import AppIconButton from "./AppIconButton";

function ModelScreen({
  children,
  onDismiss,
  visible,
  animationType = "slide",
  header = "Modal Title",
  rightElement,
}) {
  return (
    <Modal
      onDismiss={onDismiss}
      visible={visible}
      animated
      animationType={animationType}
      rightElement={rightElement}
    >
      <Screen>
        <AppScreenHeader
          leftElement={
            <AppIconButton
              onPress={onDismiss}
              color="black"
              name="keyboard-arrow-down"
            />
          }
          rightElement={rightElement}
        >
          {header}
        </AppScreenHeader>
        {children}
      </Screen>
    </Modal>
  );
}

export default ModelScreen;
