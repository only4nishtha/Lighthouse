export const IS_DEV_ENV = process.env.NODE_ENV === "development";

export const BASE_URL = IS_DEV_ENV
  ? process.env.REACT_APP_BASE_URL
  : process.env.REACT_APP_BASE_PROD_URL;
  

// ✅ NEW: separate backend (non-v1) base server
export const BASE_URL_SERVER = process.env.REACT_APP_BASE_URL_SERVER;

// or use REACT_APP_BASE_PROD_SERVER if defined separately

// Google tag constants
export const MEASUREMENT_ID = "AW-16448973039";
export const SIGNUP_LABEL = "AW-16448973039/a1ZXCLOnsawZEO_RvaM9";
export const ENQUIRY_LABEL = "AW-16448973039/5hNyCIazsawZEO_RvaM9";

export const gender = [
  { value: "MALE", label: "MALE" },
  { value: "FEMALE", label: "FEMALE" },
];
