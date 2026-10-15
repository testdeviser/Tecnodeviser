import countries from "./countryCallingCodes.json";

export { countries };

export function internationalPhone(countryCode: string, number: string) {
  const country = countries.find((item) => item.code === countryCode);
  return country ? country.dialCode + number.replace(/\D/g, "") : "";
}
