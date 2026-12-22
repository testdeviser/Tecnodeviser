import { CONFIGURATOR_PATH } from "../configurator.data";

// The Configurator's own policies. The agency website has separate pages at
// /terms-and-conditions, /refund-policy and /privacy-policy.
export const TERMS_PATH = `${CONFIGURATOR_PATH}/terms-and-conditions`;
export const REFUND_PATH = `${CONFIGURATOR_PATH}/refund-policy`;
export const PRIVACY_PATH = `${CONFIGURATOR_PATH}/privacy-policy`;

export const policyLinks = [
  { label: "Terms & Conditions", to: TERMS_PATH },
  { label: "Refund Policy", to: REFUND_PATH },
  { label: "Privacy Policy", to: PRIVACY_PATH },
];
