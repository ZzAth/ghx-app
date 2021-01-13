import React, { useState } from "react";
import { StyleSheet } from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";

export default DatePicker = ({
  date = new Date(),
  onChange,
  mode = "date",
  minimumDate,
  isVisible,
  onCancel,
}) => {
  const [dt, setDt] = useState(date || new Date());

  const handleChange = (selectedDate) => {
    const currentDate = selectedDate || date;
    setDt(currentDate);
    onChange && onChange(selectedDate);
  };

  return (
    <DateTimePickerModal
      date={dt}
      isVisible={isVisible}
      mode={mode}
      display="spinner"
      onConfirm={handleChange}
      minimumDate={minimumDate}
      onCancel={onCancel}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 1,
    position: "absolute",
    borderColor: "silver",
    backgroundColor: "white",
    width: "100%",
    bottom: 0,
  },
  btnp: {
    padding: 10,
  },
  btn: {
    flexDirection: "row",
    justifyContent: "flex-end",
    borderBottomWidth: 1,
    borderColor: "silver",
  },
});
