export const generateToken = (length = 6): string => {
  const digits = "0123456789";
  let token = "";

  const randomValues = new Uint8Array(length);
  crypto.getRandomValues(randomValues);

  for (let i = 0; i < length; i++) {
    token += digits[randomValues[i] % digits.length];
  }

  return token;
};
