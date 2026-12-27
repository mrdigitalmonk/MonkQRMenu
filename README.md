<div align="center">

<img src="assets/hero.svg" width="100%" alt="MONK QR MENU">

### 🍽️ Free QR Restaurant Ordering — Google Sheets + Telegram

**Customers scan the table QR, browse the menu and place an order — it lands straight on Telegram at the counter.**
**Edit prices and availability live from a Google Sheet. No server, no monthly cost.**

<img src="assets/badges.svg" width="100%" alt="Zero cost, no server, Google Sheets, Telegram orders, MIT license">

</div>

---

<img src="assets/preview.svg" width="100%" alt="Preview">

<div align="center">
<img src="assets/phone-preview.svg" width="100%" alt="MONK QR MENU phone preview">
</div>

| 📱 Customer Side | 🧾 Counter Side | 📊 Owner Side |
| :---: | :---: | :---: |
| Table QR scan | Order on Telegram | Edit prices in the Sheet |
| Category tabs | Table number + phone | Item ON/OFF (YES/NO) |
| One-tap cart | Item-wise quantity | End-of-Day sale report |

---

<img src="assets/features.svg" width="100%" alt="Features">

- 📷 **Table-Specific QR Codes** — a separate link for every table: `?table=1`, `?table=2`, `?table=3`…
- 📊 **Live Menu from Google Sheets** — change a price or mark an item `NO`, the menu updates instantly
- ✈️ **Instant Telegram Orders** — orders reach the counter Telegram group with table number and phone
- 🛒 **Premium Dark Menu** — category tabs, one-tap quantity, sticky cart bar, mobile-first design
- 📞 **Phone Number Capture** — the customer's number is taken before the order is confirmed
- 📦 **End-of-Day Report** — the full day's sales and item-wise quantities on Telegram in one click
- 🔒 **Safe by Design** — the bot token lives only in your private Sheet script, never in public code
- 🛡️ **No Default PIN** — the counter PIN is left blank, set your own strong PIN
- 💰 **100% Zero Cost** — GitHub Pages + Google Sheets + Telegram, all free
- 🎨 **Easy Branding** — change the restaurant name, tagline and currency from `config.js` only

---

<img src="assets/how.svg" width="100%" alt="How it works">

| Step | What happens |
| :---: | :--- |
| 1️⃣ | The customer scans the QR code placed on the table |
| 2️⃣ | That table's menu opens, with prices loaded live from the Sheet |
| 3️⃣ | The customer picks items and orders with their phone number |
| 4️⃣ | The order reaches the counter Telegram group instantly |
| 5️⃣ | At night, the counter pulls the End-of-Day sale report in one click |

---

<img src="assets/setup.svg" width="100%" alt="Setup">

### 📋 Step 1 — Create the Google Sheet

1. Create a new spreadsheet at [sheets.google.com](https://sheets.google.com)
2. Add two tabs at the bottom with these exact names: **`Menu`** and **`Orders`**
3. Put these columns in the first row of the `Menu` tab, then fill in your menu from the second row:

| ID | Item Name | Category | Rate | Available |
| :---: | :--- | :--- | :---: | :---: |
| 1 | Classic Cheese Burger | Mains | 150 | YES |
| 2 | Margherita Pizza | Mains | 250 | YES |
| 3 | Cold Coffee | Drinks | 110 | YES |
| 4 | Fresh Lime Soda | Drinks | 60 | NO |

> 💡 When an item runs out, write `NO` in `Available` — the menu will show **SOLD OUT**.

### 🤖 Step 2 — Create the Telegram bot

1. Send `/newbot` to **@BotFather** on Telegram and create your bot
2. Copy the **Bot Token** BotFather gives you
3. Create a Telegram group for the counter and add the bot to it
4. Send a test message in the group, then open this in your browser:
   `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
5. Copy the group's **`chat.id`** from there (including the `-` sign)

### 🔗 Step 3 — Connect the Sheet to Telegram

1. Open **Extensions → Apps Script** in the Sheet
2. Paste the full code from this repo's **`google-apps-script.js`** file there
3. Replace `YOUR_BOT_TOKEN_HERE` and `YOUR_CHAT_ID_HERE` at the top with your values
4. Select **Deploy → New deployment → Web app**
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
5. Click **Deploy** and copy the **Web App URL**

### ⚙️ Step 4 — Set up `config.js`

Open this repo's `config.js` file and fill in your details:

```javascript
const CONFIG = {
  RESTAURANT_NAME: "🍕 My Restaurant",
  TAGLINE: "Scan • Order • Enjoy",
  CURRENCY: "₹",
  GOOGLE_SCRIPT_URL: "PASTE_YOUR_WEB_APP_URL_HERE",
  COUNTER_PIN: "YOUR_STRONG_PIN_HERE"
};
```

> 🔒 **Always set your own counter PIN.** No default PIN is included — until you set your PIN, the counter/EOD feature stays disabled. That is the safe way.

### 🚀 Step 5 — Go live (GitHub Pages)

1. Keep this repo in your GitHub account
2. In **Settings → Pages**, select the `main` branch and click **Save**
3. Your menu link is ready: `https://YOUR-USERNAME.github.io/MonkQRMenu/`

### 🖨️ Step 6 — Make the table QR codes

Create a separate QR for every table with any free QR generator:

| Table | Put this link in the QR |
| :---: | :--- |
| 🪑 Table 1 | `https://YOUR-USERNAME.github.io/MonkQRMenu/?table=1` |
| 🪑 Table 2 | `https://YOUR-USERNAME.github.io/MonkQRMenu/?table=2` |
| 🪑 Table 3 | `https://YOUR-USERNAME.github.io/MonkQRMenu/?table=3` |

Print the QR codes and place one on every table. That is it, the system is live. 🎉

### 📦 Counter / End-of-Day report

At the end of the day, open this link and enter your PIN:

`https://YOUR-USERNAME.github.io/MonkQRMenu/?counter=1`

The full day's orders, total sales and item-wise quantities will arrive on Telegram.

---

<img src="assets/security.svg" width="100%" alt="Security">

- 🔑 **The bot token is not in public code** — it stays only in your private Google Sheet script
- 🛡️ **No default PIN** — the counter feature works only after you set your own PIN
- 🚫 **Never commit secrets** — never put a token, chat ID or PIN in a public repo
- 📱 **Customer data** is saved only in the `Orders` tab of your Sheet

---

## ❓ Common Questions

<details>
<summary><b>💰 Is it really free?</b></summary>

Yes. GitHub Pages, Google Sheets and Telegram are all free. No server rent, no monthly bill.

</details>

<details>
<summary><b>📊 When does the menu update after a price change?</b></summary>

As soon as you change the price in the Sheet. When a customer opens the menu, they see the new price. No need to touch the code.

</details>

<details>
<summary><b>🍽️ What if an item runs out?</b></summary>

Write `NO` in that item's `Available` column in the Sheet. The menu will show that item as **SOLD OUT**.

</details>

<details>
<summary><b>🧪 Can I try it without setup?</b></summary>

Yes. Leave `GOOGLE_SCRIPT_URL` empty and the demo menu will run. Orders in demo mode go nowhere.

</details>

---

## 🗂️ Project Structure

| File | Purpose |
| :--- | :--- |
| `index.html` | Premium QR menu page — tabs, cart, order |
| `config.js` | Restaurant name, Sheet URL, counter PIN |
| `google-apps-script.js` | Sheet + Telegram bridge (paste into Apps Script) |
| `assets/` | Animated SVG graphics for the README |
| `LICENSE` | MIT License |

---

<div align="center">

<img src="assets/footer.svg" width="100%" alt="Digital Monk">

**MONK QR MENU** • By RiTik Jha • Digital Monk

⭐ If you like it, star the repo — a zero-cost system for cafe owners.

</div>
