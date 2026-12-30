export function validEmail(value: string) {
  const email = value.trim();
  return email.length <= 254 && !email.includes("..") &&
    /^[^\s@.]+(?:\.[^\s@.]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(email);
}

export function validPhone(value: string) {
  const phone = value.trim();
  if (!/^\+?[\d ()-]+$/.test(phone)) return false;
  const digits = phone.replace(/\D/g, "");
  if (phone.startsWith("+91")) return /^91[6-9]\d{9}$/.test(digits);
  if (phone.startsWith("+1")) return digits.length === 11;
  return /^[1-9]\d{6,14}$/.test(digits) || /^0\d{8,11}$/.test(digits);
}

export function passwordError(password: string) {
  if (password.trim().length < 8 || password.length > 128) {
    return "Use 8 to 128 characters, excluding leading and trailing spaces.";
  }
  if (!/[a-z]/i.test(password) || !/\d/.test(password)) {
    return "Include a letter and a number in your password.";
  }
  return "";
}
