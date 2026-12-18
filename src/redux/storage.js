const key = "jdzHotels";

export function loadData() {
  try {
    return JSON.parse(localStorage.getItem(key)) || {};
  } catch {
    return {};
  }
}

export function saveData(data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    alert("Browser storage is full. Please delete some hotels.");
  }
}
