// ============================================================
// MONK QR MENU — Restaurant Configuration
// Sirf ye file edit karo, baaki sab automatic hai.
// ============================================================
const CONFIG = {
  RESTAURANT_NAME: "MONK QR MENU",
  TAGLINE: "Scan • Order • Enjoy",
  CURRENCY: "₹",

  // Google Apps Script Web App URL (khali = Demo Mode)
  GOOGLE_SCRIPT_URL: "",

  // Counter PIN: khali rakha hai taaki koi default PIN na ho.
  // Counter/EOD feature use karne se pehle apna strong PIN yahan set karo.
  COUNTER_PIN: "",

  // Demo menu (jab GOOGLE_SCRIPT_URL khali ho)
  DEMO_MENU: [
    { id: 1, name: "Classic Cheese Burger", category: "Mains", price: 150, available: true },
    { id: 2, name: "Margherita Pizza", category: "Mains", price: 250, available: true },
    { id: 3, name: "Crispy Peri-Peri Fries", category: "Sides", price: 90, available: true },
    { id: 4, name: "Grilled Sandwich", category: "Sides", price: 120, available: true },
    { id: 5, name: "Cold Coffee", category: "Drinks", price: 110, available: true },
    { id: 6, name: "Fresh Lime Soda", category: "Drinks", price: 60, available: true }
  ]
};
