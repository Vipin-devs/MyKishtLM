// Default Sample Data with Strong User Passwords (Demo Password: Vipin@123)
const DEFAULT_DATA = {
  customers: [
    { id: "c1", name: "Ujjwal Mishra", mobile: "7007422216", email: "Ujjwalmishra0224@gmail.com", address: "Kanpur, UP", password: "Vipin@123" },
    { id: "c2", name: "Vipin Yadav", mobile: "7268098620", email: "vipinavengers@gmail.com", address: "Kanpur, UP", password: "Vipin@123" },
    { id: "c3", name: "Harsh", mobile: "6385232362", email: "harsh@gmail.com", address: "Kanpur, UP", password: "Vipin@123" },
    { id: "c4", name: "Chetan Tiwari", mobile: "8707022392", email: "ct62612@gmail.com", address: "Kanpur, UP", password: "Vipin@123" }
  ],
  loans: [
    { id: "l1", customerId: "c1", principal: 43800, interestRate: 5, interestAmt: 2190, totalPayable: 45990, installment: 500, frequency: "daily", startDate: "2026-11-10", status: "active" },
    { id: "l2", customerId: "c2", principal: 20000, interestRate: 3, interestAmt: 600, totalPayable: 20600, installment: 400, frequency: "daily", startDate: "2026-11-15", status: "active" },
    { id: "l3", customerId: "c2", principal: 20000, interestRate: 5, interestAmt: 1000, totalPayable: 21000, installment: 120, frequency: "daily", startDate: "2026-11-18", status: "active" },
    { id: "l4", customerId: "c3", principal: 20000, interestRate: 5, interestAmt: 1000, totalPayable: 21000, installment: 300, frequency: "daily", startDate: "2026-11-12", status: "active" },
    { id: "l5", customerId: "c4", principal: 20000, interestRate: 5, interestAmt: 1000, totalPayable: 21000, installment: 300, frequency: "daily", startDate: "2026-11-14", status: "active" }
  ],
  collections: [
    { id: "col1", customerId: "c2", loanId: "l2", amount: 400, date: "2026-11-22" },
    { id: "col2", customerId: "c2", loanId: "l3", amount: 244, date: "2026-11-23" }
  ]
};

function getDB() {
  const raw = localStorage.getItem("mykisht_db");
  if (!raw) {
    localStorage.setItem("mykisht_db", JSON.stringify(DEFAULT_DATA));
    return DEFAULT_DATA;
  }
  return JSON.parse(raw);
}

function saveDB(db) {
  localStorage.setItem("mykisht_db", JSON.stringify(db));
}

// Strict Password Validation: min 8 chars, 1 Uppercase, 1 Digit, 1 Special Char
function validateStrongPassword(pwd) {
  if (pwd.length < 8) return "Password must be at least 8 characters long.";
  if (!/[A-Z]/.test(pwd)) return "Password must include at least 1 uppercase letter (A-Z).";
  if (!/[0-9]/.test(pwd)) return "Password must include at least 1 digit (0-9).";
  if (!/[^A-Za-z0-9]/.test(pwd)) return "Password must include at least 1 special character (!@#$%^&*).";
  return null; // Valid
}