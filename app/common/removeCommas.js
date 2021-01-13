export default function removeCommas(str) {
  if (!str || str === "") return 0;
  return new String(str).replace(/[A-Za-z,]/g, "");
}
