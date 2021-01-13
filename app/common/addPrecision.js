export default function addPrecision(string) {
  if (new String(string).indexOf(".") === -1) {
    return string + ".00";
  }
  return parseFloat(string).toFixed(2);
}
