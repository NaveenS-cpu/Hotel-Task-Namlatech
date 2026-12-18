// small helper to call our dummy backend (server/index.js)
async function request(url, method = "GET", body) {
  let res;
  try {
    res = await fetch("/api" + url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    alert("Server is not running. Start it with npm run dev.");
    throw new Error("Server is not running");
  }

  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}

export const getData = (url) => request(url);
export const postData = (url, body) => request(url, "POST", body);
export const putData = (url, body) => request(url, "PUT", body);
export const deleteData = (url) => request(url, "DELETE");
