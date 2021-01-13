import removeCommas from "./removeCommas";
import Intl from "intl";
import "intl/locale-data/jsonp/en";

export default function weightFormat(str) {
  const string = String(str).match(/[0-9.-]/g);

  if (string === "" || !string) return "";
  let res = removeCommas(string);

  if (string[string.length - 1] !== "." && string[string.length - 1] !== "0")
    res = new Intl.NumberFormat({ minimumFractionDigits: 2 }).format(
      removeCommas(string)
    );
  return res;
}
