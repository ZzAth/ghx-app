import { Alert } from "react-native";
import { Actions } from "react-native-router-flux";
import api from "../apis/api";

export default function useGemActions() {
  const removeGem = ({ gem }) => {
    Alert.alert(
      "Remove ?",
      `Are you sure want to remove ${gem.name} ${gem.weight}ct ?`,
      [
        {
          onPress: () => handleRemoveGem({ gem }),
          text: "Remove",
          style: "destructive",
        },
        { text: "Cancel" },
      ]
    );
  };

  const handleRemoveGem = async ({ gem }) => {
    const res = await api.post("gem/remove", gem);
    if (!res.ok) return Alert.alert("Sorry !", res.originalError.message);
    Actions.jump("stones");
  };

  return { removeGem };
}
