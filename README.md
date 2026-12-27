<div align="center">

<img src="assets/hero.svg" width="100%" alt="MONK QR MENU">

### 🍽️ Free QR Restaurant Ordering — Google Sheets + Telegram

**Customer table ka QR scan kare, menu dekhe, order kare — order seedha counter par Telegram mein.**
**Price aur availability Google Sheet se live badlo. Koi server nahi, koi monthly cost nahi.**

<img src="assets/badges.svg" width="100%" alt="Zero cost, no server, Google Sheets, Telegram orders, MIT license">

</div>

---

<img src="assets/preview.svg" width="100%" alt="Preview">

<div align="center">
<img src="assets/phone-preview.svg" width="100%" alt="MONK QR MENU phone preview">
</div>

| 📱 Customer Side | 🧾 Counter Side | 📊 Owner Side |
| :---: | :---: | :---: |
| Table QR scan | Telegram par order | Sheet se price edit |
| Category tabs | Table number + phone | Item ON/OFF (YES/NO) |
| One-tap cart | Item-wise quantity | End-of-Day sale report |

---

<img src="assets/features.svg" width="100%" alt="Features">

- 📷 **Table-Specific QR Codes** — har table ka apna link: `?table=1`, `?table=2`, `?table=3`…
- 📊 **Live Menu from Google Sheets** — price badlo ya item `NO` karo, menu turant update
- ✈️ **Instant Telegram Orders** — order counter ke Telegram group mein table number aur phone ke saath
- 🛒 **Premium Dark Menu** — category tabs, one-tap quantity, sticky cart bar, mobile-first design
- 📞 **Phone Number Capture** — order confirm karne se pehle customer ka number
- 📦 **End-of-Day Report** — ek click mein din bhar ki sale aur item-wise quantity Telegram par
- 🔒 **Safe by Design** — bot token sirf tumhari private Sheet script mein, public code mein kabhi nahi
- 🛡️ **No Default PIN** — counter PIN khali rakha hai, apna strong PIN khud set karo
- 💰 **100% Zero Cost** — GitHub Pages + Google Sheets + Telegram, teeno free
- 🎨 **Easy Branding** — restaurant ka naam, tagline aur currency sirf `config.js` se badlo

---

<img src="assets/how.svg" width="100%" alt="How it works">

| Step | Kya hota hai |
| :---: | :--- |
| 1️⃣ | Customer table par laga QR code scan karta hai |
| 2️⃣ | Us table ka menu khulta hai, prices Sheet se live aate hain |
| 3️⃣ | Customer items select karke phone number ke saath order karta hai |
| 4️⃣ | Order counter ke Telegram group mein turant pahunchta hai |
| 5️⃣ | Raat ko counter ek click mein End-of-Day sale report le leta hai |

---

<img src="assets/setup.svg" width="100%" alt="Setup">

### 📋 Step 1 — Google Sheet banao

1. [sheets.google.com](https://sheets.google.com) par nayi spreadsheet banao
2. Neeche do tabs banao, exact naam: **`Menu`** aur **`Orders`**
3. `Menu` tab ki pehli row mein ye columns likho, dusri row se apna menu bharo:

| ID | Item Name | Category | Rate | Available |
| :---: | :--- | :--- | :---: | :---: |
| 1 | Classic Cheese Burger | Mains | 150 | YES |
| 2 | Margherita Pizza | Mains | 250 | YES |
| 3 | Cold Coffee | Drinks | 110 | YES |
| 4 | Fresh Lime Soda | Drinks | 60 | NO |

> 💡 Item khatm ho jaye to `Available` mein `NO` likh do — menu mein **SOLD OUT** dikhega.

### 🤖 Step 2 — Telegram bot banao

1. Telegram par **@BotFather** ko `/newbot` bhejo aur bot banao
2. BotFather jo **Bot Token** de, use copy kar lo
3. Counter ke liye ek Telegram group banao, bot ko usme add karo
4. Group mein ek test message bhejo, phir browser mein ye kholo:
   `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
5. Wahan se group ki **`chat.id`** copy karo (`-` sign ke saath)

### 🔗 Step 3 — Sheet ko Telegram se jodo

1. Sheet mein **Extensions → Apps Script** kholo
2. Is repo ki **`google-apps-script.js`** file ka poora code wahan paste karo
3. Upar `YOUR_BOT_TOKEN_HERE` aur `YOUR_CHAT_ID_HERE` apni values se badlo
4. **Deploy → New deployment → Web app** select karo
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
5. **Deploy** karke **Web App URL** copy kar lo

### ⚙️ Step 4 — `config.js` set karo

Is repo ki `config.js` file kholo aur apni details bharo:

```javascript
const CONFIG = {
  RESTAURANT_NAME: "🍕 My Restaurant",
  TAGLINE: "Scan • Order • Enjoy",
  CURRENCY: "₹",
  GOOGLE_SCRIPT_URL: "PASTE_YOUR_WEB_APP_URL_HERE",
  COUNTER_PIN: "APNA_STRONG_PIN_YAHAN"
};
```

> 🔒 **Counter PIN zaroor badlo.** Default PIN rakha hi nahi gaya hai — jab tak tum apna PIN set nahi karoge, counter/EOD feature band rahega. Yahi safe tareeka hai.

### 🚀 Step 5 — Live karo (GitHub Pages)

1. Is repo ko apne GitHub account mein rakho
2. **Settings → Pages** mein branch `main` select karke **Save** karo
3. Tumhara menu link ready: `https://YOUR-USERNAME.github.io/MonkQRMenu/`

### 🖨️ Step 6 — Table QR codes banao

Har table ke liye alag QR banao, kisi bhi free QR generator se:

| Table | QR mein ye link daalo |
| :---: | :--- |
| 🪑 Table 1 | `https://YOUR-USERNAME.github.io/MonkQRMenu/?table=1` |
| 🪑 Table 2 | `https://YOUR-USERNAME.github.io/MonkQRMenu/?table=2` |
| 🪑 Table 3 | `https://YOUR-USERNAME.github.io/MonkQRMenu/?table=3` |

QR print karke har table par laga do. Bas, system live hai. 🎉

### 📦 Counter / End-of-Day report

Din ke end mein ye link kholo aur apna PIN daalo:

`https://YOUR-USERNAME.github.io/MonkQRMenu/?counter=1`

Poore din ke orders, total sale aur item-wise quantity Telegram par aa jayegi.

---

<img src="assets/security.svg" width="100%" alt="Security">

- 🔑 **Bot token public code mein nahi hai** — wo sirf tumhari private Google Sheet script mein rehta hai
- 🛡️ **Koi default PIN nahi** — counter feature tabhi chalega jab tum apna PIN set karoge
- 🚫 **Koi secret commit mat karo** — token, chat ID ya PIN kabhi public repo mein mat daalo
- 📱 **Customer data** sirf tumhari Sheet ke `Orders` tab mein save hota hai

---

## ❓ Common Questions

<details>
<summary><b>💰 Kya ye sach mein free hai?</b></summary>

Haan. GitHub Pages, Google Sheets aur Telegram — teeno free hain. Koi server rent nahi, koi monthly bill nahi.

</details>

<details>
<summary><b>📊 Price change karne par menu kab update hoga?</b></summary>

Sheet mein price badalte hi. Customer jab menu kholega, use naya price dikhega. Code chhune ki zaroorat nahi.

</details>

<details>
<summary><b>🍽️ Item khatm ho jaye to?</b></summary>

Sheet mein us item ke `Available` column mein `NO` likh do. Menu mein wo item **SOLD OUT** dikhega.

</details>

<details>
<summary><b>🧪 Bina setup ke try kar sakte hain?</b></summary>

Haan. `GOOGLE_SCRIPT_URL` khali rakho to demo menu chalega. Order demo mode mein kahin nahi jayega.

</details>

---

## 🗂️ Project Structure

| File | Kaam |
| :--- | :--- |
| `index.html` | Premium QR menu page — tabs, cart, order |
| `config.js` | Restaurant naam, Sheet URL, counter PIN |
| `google-apps-script.js` | Sheet + Telegram bridge (Apps Script mein paste karo) |
| `assets/` | README ke animated SVG graphics |
| `LICENSE` | MIT License |

---

<div align="center">

<img src="assets/footer.svg" width="100%" alt="Digital Monk">

**MONK QR MENU** • By RiTik Jha • Digital Monk

⭐ Pasand aaye to repo ko star kar do — cafe owners ke liye zero-cost system hai.

</div>
