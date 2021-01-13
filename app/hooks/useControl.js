import { useContext, useEffect, useState } from "react";
import api from "../apis/api";

export default function useControl() {
  const [control, setControl] = useState({});

  // useEffect(() => {
  //   load();
  // }, []);
  const load = async () => {
    const res = await api.get("config/control");

    if (res.ok) {
      const { block } = res.data;
      setControl(block);
    }
  };
  return { control };
}
