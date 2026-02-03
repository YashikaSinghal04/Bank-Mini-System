## Demo Script – SecureBank (2–3 Minutes)

This script helps you record a clean, structured demo video of the SecureBank app.

---

### 1. Introduction (10–15 seconds)

- Introduce yourself and the project:
  - “Hi, this is my SecureBank project – a modern banking simulation built with React and Vite.”
  - Mention key features: create account, deposit, withdraw, transfer with KYC validation.

---

### 2. UI Overview (15–20 seconds)

- Briefly show the layout:
  - Left side: **tabs** for Create / Deposit / Withdraw / Transfer.
  - Right side: **overview stats**, **accounts list**, and **notifications panel**.
  - Point out glassmorphism / gradient design and that the app is responsive.

---

### 3. Scenario 1 – Successful Transfer

1. **Create Account A (Alice, KYC ✓)**
   - Open the *Create* tab.
   - Enter name “Alice”, an initial deposit (e.g. 5000), keep KYC **checked**.
   - Click **Create account**.
2. **Create Account B (Bob, No KYC)**
   - Enter name “Bob”, initial deposit (e.g. 1000), uncheck KYC.
   - Click **Create account**.
3. Show the **Accounts** list:
   - Point out balances and KYC badges.
4. Go to **Transfer** tab:
   - Sender: Alice, Receiver: Bob, Amount: 1000.
   - Click **Transfer**.
5. Show result:
   - Balances updated correctly.
   - Notification: successful transfer.

---

### 4. Scenario 2 – KYC Validation (Error)

1. Stay on **Transfer** tab.
2. Now set **Sender** to Bob (no KYC) and **Receiver** to Alice.
3. Enter an amount (e.g. 100).
4. Click **Transfer**.
5. Explain the error:
   - Notification shows: sender is **not KYC verified**.
   - KYC is **mandatory** for the sender account.

---

### 5. Scenario 3 – Insufficient Balance (Error)

1. Keep **Sender** as Alice and **Receiver** as Bob.
2. Enter an amount **larger than Alice’s balance** (e.g. 100000).
3. Click **Transfer**.
4. Explain the error:
   - Notification shows **insufficient balance**.

---

### 6. Scenario 4 – Deposit & Withdraw

1. Go to **Deposit** tab:
   - Select Alice’s account.
   - Enter an amount (e.g. 500) and click **Deposit**.
   - Show updated balance + success notification.
2. Go to **Withdraw** tab:
   - Select Bob’s account.
   - Enter an amount (e.g. 300) and click **Withdraw**.
   - Show balance updating and mention validation against overdrawing.

---

### 7. Conclusion (10–15 seconds)

- Summarize:
  - “This project demonstrates account creation, deposits, withdrawals, and secure transfers with KYC and balance validations.”
  - Mention React, Vite, TypeScript, and localStorage persistence.
- Thank the viewer:
  - “Thanks for watching my SecureBank demo.”

