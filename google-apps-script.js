// ============================================================
// MONK QR MENU — Google Apps Script (Sheet + Telegram bridge)
// Sheet ke Extensions > Apps Script mein ye code paste karo.
// Bot token sirf yahin rehta hai, public code mein kabhi nahi.
// ============================================================
const BOT_TOKEN = "YOUR_BOT_TOKEN_HERE";
const CHAT_ID = "YOUR_CHAT_ID_HERE";

function doGet() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Menu");
  const rows = sheet.getDataRange().getValues();
  const menu = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    if (!r[1]) continue;
    menu.push({
      id: r[0],
      name: String(r[1]),
      category: String(r[2] || "Menu"),
      price: Number(r[3]) || 0,
      available: String(r[4]).trim().toUpperCase() !== "NO"
    });
  }
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, menu: menu }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  if (data.action === "eod") return sendEodReport();
  return placeOrder(data);
}

function placeOrder(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName("Orders");
  const lines = data.items.map(function (it) {
    return it.name + " x" + it.qty + " = " + it.qty * it.price;
  });
  sheet.appendRow([
    new Date(), data.table, data.phone, lines.join(", "), data.total
  ]);
  const msg =
    "🍽️ NEW ORDER — Table " + data.table + "\n" +
    "📞 " + data.phone + "\n" +
    lines.join("\n") + "\n" +
    "💰 Total: " + data.total;
  sendTelegram(msg);
  return json({ ok: true });
}

function sendEodReport() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Orders");
  const rows = sheet.getDataRange().getValues();
  let orders = 0, total = 0;
  const sold = {};
  const today = new Date().toDateString();
  for (let i = 1; i < rows.length; i++) {
    if (new Date(rows[i][0]).toDateString() !== today) continue;
    orders++;
    total += Number(rows[i][4]) || 0;
    String(rows[i][3]).split(", ").forEach(function (part) {
      const m = part.match(/^(.*) x(\d+)/);
      if (m) sold[m[1]] = (sold[m[1]] || 0) + Number(m[2]);
    });
  }
  const lines = Object.keys(sold).map(function (k) { return k + " x" + sold[k]; });
  sendTelegram(
    "📦 END OF DAY REPORT\nOrders: " + orders +
    "\nTotal Sale: " + total + "\n" + (lines.join("\n") || "No orders today")
  );
  return json({ ok: true });
}

function sendTelegram(text) {
  UrlFetchApp.fetch("https://api.telegram.org/bot" + BOT_TOKEN + "/sendMessage", {
    method: "post",
    payload: { chat_id: CHAT_ID, text: text }
  });
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
