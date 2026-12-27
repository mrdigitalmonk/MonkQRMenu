// ============================================================
// MONK QR MENU — Restaurant Configuration
// Edit only this file, everything else is automatic.
// ============================================================
const CONFIG = {
  RESTAURANT_NAME: "MONK QR MENU",
  TAGLINE: "Scan • Order • Enjoy",
  CURRENCY: "₹",

  // Google Apps Script Web App URL (empty = Demo Mode)
  GOOGLE_SCRIPT_URL: "",

  // Counter PIN: left blank so there is no default PIN.
  // Set your own strong PIN here before using the Counter/EOD feature.
  COUNTER_PIN: "",

  // Demo menu (when GOOGLE_SCRIPT_URL is empty)
  DEMO_MENU: [
    { id: 1, name: "Classic Cheese Burger", category: "Mains", price: 150, available: true },
    { id: 2, name: "Margherita Pizza", category: "Mains", price: 250, available: true },
    { id: 3, name: "Crispy Peri-Peri Fries", category: "Sides", price: 90, available: true },
    { id: 4, name: "Grilled Sandwich", category: "Sides", price: 120, available: true },
    { id: 5, name: "Cold Coffee", category: "Drinks", price: 110, available: true },
    { id: 6, name: "Fresh Lime Soda", category: "Drinks", price: 60, available: true }
  ]
};
