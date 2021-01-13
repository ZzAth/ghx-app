import React from "react";
import { View, StyleSheet } from "react-native";
import AppScreenHeader from "../common/AppScreenHeader";
import AppText from "../common/AppText";
import Screen from "../common/Screen";

function Notes({ gem }) {
  return (
    <Screen
      header={
        <AppScreenHeader back style={{ fontSize: 20 }}>
          Note
        </AppScreenHeader>
      }
    >
      <View style={styles.container}>
        <AppText style={styles.text}>{gem.note}</AppText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  text: {
    fontSize: 20,
  },
});

export default Notes;
