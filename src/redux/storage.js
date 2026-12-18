const key = "jdzHotels";

export function loadData() {
  try {
    return JSON.parse(localStorage.getItem(key)) || {};
  } catch {
    return {};
  }
}

export function saveData(data) {
  localStorage.setItem(key, JSON.stringify(data));
}
