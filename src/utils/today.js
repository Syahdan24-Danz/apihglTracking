const nowDate = () => {
  const now = new Date();
  const timezoneOffset = now.getTimezoneOffset();
  const offsetHours = -timezoneOffset / 60;
  const offsetString =
    (offsetHours >= 0 ? "+" : "") +
    String(offsetHours).padStart(2, "0") +
    ":00";
  const consentUpdatedAt = now.toISOString().split("Z")[0] + offsetString;
  return consentUpdatedAt;
};


module.exports = { nowDate };