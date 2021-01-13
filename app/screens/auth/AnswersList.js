import React, { useState } from "react";
import { StyleSheet } from "react-native";
import AppListItem from "../../common/AppListItem";
import AppScreenHeader from "../../common/AppScreenHeader";
import AppText from "../../common/AppText";
import Screen from "../../common/Screen";
import { colors } from "../../config/colors";

function AnswersList({
  header = "",
  onPress,
  list,
  selected: selects = [],
  multiSelect = false,
  namex,
}) {
  const [selected, setSelected] = useState(selects);
  return (
    <Screen header={<AppScreenHeader back>{header}</AppScreenHeader>}>
      {list.map((li, ind) => {
        return (
          <AppListItem
            titleStyle={{ height: 35 }}
            onPress={() => {
              const index = selected.indexOf(li);
              let list = [];
              if (!multiSelect) {
                onPress(namex, [li]);
                setSelected([li]);
                return;
              }

              if (index !== -1) {
                list = [
                  ...selected.slice(0, index),
                  ...selected.slice(index + 1),
                ];
              } else {
                list = [...selected, li];
              }
              onPress(namex, list);
              setSelected(list);
            }}
            key={String(ind)}
            title={li}
            checked={selected.indexOf(li) !== -1}
          />
        );
      })}
      {multiSelect && (
        <AppText
          fontSize={17}
          color={colors.gray}
          center
          containerStye={{ margin: 20 }}
        >
          You can select multiple answers
        </AppText>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {},
});

export default AnswersList;
