import React from "react";
import { StyleSheet } from "react-native";
import { ListItem, Avatar } from "react-native-elements";
import { colors } from "../config/colors";
import AppIcon from "./AppIcon";

function AppListItem({
  title,
  subtitle,
  leftIcon,
  chevron,
  onPress,
  titleStyle,
  subtitleStyle,
  titleLines,
  subtitleLines,
  checked,
  noBottomDivider,
  renderTitle,
  renderSubtitle,
}) {
  return (
    <ListItem
      underlayColor="#ffffff70"
      onPress={onPress}
      containerStyle={styles.container}
      bottomDivider={!noBottomDivider}
    >
      {leftIcon && (
        <React.Fragment>
          {leftIcon.image && (
            <Avatar
              imageProps={leftIcon.image ? { source: leftIcon.image } : {}}
            />
          )}
          {!leftIcon.image && (
            <Avatar
              icon={{
                name: leftIcon.name || "diamond",
                type: leftIcon.type || "font-awesome",
                color: leftIcon.color || colors.primaryDark,
                size: leftIcon.size || 25,
              }}
            />
          )}
        </React.Fragment>
      )}
      <ListItem.Content>
        {renderTitle
          ? renderTitle
          : title && (
              <ListItem.Title
                numberOfLines={titleLines}
                style={[styles.title, titleStyle]}
              >
                {title}
              </ListItem.Title>
            )}
        {renderSubtitle
          ? renderSubtitle
          : subtitle?.length > 0 && (
              <ListItem.Subtitle
                numberOfLines={subtitleLines}
                style={[styles.subtitle, subtitleStyle]}
              >
                {subtitle}
              </ListItem.Subtitle>
            )}
      </ListItem.Content>

      {checked && <AppIcon name="check" type="feather" />}
      {chevron && <ListItem.Chevron color={colors.primaryDark} />}
    </ListItem>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "transparent" },
  title: { fontWeight: "500" },
  subtitle: {
    color: colors.primaryDark,
    fontSize: 18,
    fontWeight: "600",
  },
});

export default AppListItem;
