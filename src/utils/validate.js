export function isEmail(text) {
  return /^\S+@\S+\.\S+$/.test(text.trim());
}

export function isPhone(text) {
  return /^[6-9]\d{9}$/.test(text.trim());
}
