## SecureBank – Modern Banking Simulation (React + Vite)

SecureBank is a **single‑page React application** that simulates a secure banking system with:

- **Create Account** (with KYC toggle and initial deposit)
- **Deposit / Withdraw**
- **Transfer** (with **mandatory** KYC + balance validations)
- **Account listing dashboard** with live balances
- **Real‑time notifications** for all operations

All data is stored in **localStorage**, so accounts and balances persist across page reloads.

---

### 1. Tech Stack

- **Framework**: React 18 (functional components + hooks)
- **Bundler**: Vite
- **Language**: TypeScript
- **Styling**: Custom CSS (glassmorphism + gradient UI)
- **State**: `useState`, `useEffect`, `useMemo`
- **Storage**: `localStorage`

---

### 2. Project Structure

```text
secure-banking-system/
├── src/
│   ├── BankingSystem.tsx   # Main banking UI + business logic
│   ├── main.ts             # React entry root
│   └── style.css           # Modern gradient / glass UI
├── index.html
├── package.json
├── README.md
├── QUICK_START.md
├── DEPLOYMENT_GUIDE.md
├── DEMO_SCRIPT.md
└── PROJECT_SUMMARY.md
```

---

### 3. Install & Run

From inside the `secure-banking-system` folder:

```bash
npm install
npm run dev
```

Then open the printed **local URL** (for example `http://localhost:5173`) in your browser.

---

### 4. Core Features

- **Create Account**
  - Name (required)
  - Initial deposit (optional, must be ≥ 0 if provided)
  - KYC checkbox (on = verified, off = pending)
  - Auto‑generated unique account number `ACCxxxxxxxxx`

- **Deposit Money**
  - Select account from dropdown
  - Positive amount required
  - Updates balance and shows success notification

- **Withdraw Money**
  - Select account from dropdown
  - Positive amount required
  - Validates **sufficient balance**

- **Transfer Money**
  - Select sender + receiver from dropdowns
  - Prevents same‑account transfers
  - **MANDATORY** checks:
    - Sender must be **KYC verified**
    - Sender must have **sufficient balance**

- **Dashboard / Accounts View**
  - All accounts listed as cards
  - Shows holder name, account no, current balance
  - Color badge for **KYC Verified** / **KYC Pending**

- **Notifications Panel**
  - Inline banner at the bottom‑right panel
  - Shows success / error messages for every operation

---

### 5. Validations Implemented

- Required fields (name, selected accounts)
- Positive number checks for all amounts
- Same‑account transfer prevention
- KYC verification for **transfers (sender only)**
- Sufficient balance for **withdraw** and **transfer**

---

### 6. Scripts

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
```

---

For setup instructions, see `QUICK_START.md`.  
For deployment instructions, see `DEPLOYMENT_GUIDE.md`.  
For assignment‑style overview, see `PROJECT_SUMMARY.md`.  
For demo video flow, see `DEMO_SCRIPT.md`.

