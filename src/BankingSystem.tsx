import React, { useEffect, useMemo, useState } from 'react';

export type BankAccount = {
  accountNo: string;
  holderName: string;
  balance: number;
  isKYCVerified: boolean;
};

type TransactionType = 'CREATE' | 'DEPOSIT' | 'WITHDRAW' | 'TRANSFER';

type NotificationVariant = 'success' | 'error' | 'info';

type Notification = {
  id: number;
  message: string;
  variant: NotificationVariant;
};

const STORAGE_KEY = 'secure-bank-accounts-v1';

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);

const generateAccountNo = () => {
  const timestamp = Date.now().toString().slice(-9);
  const random = Math.floor(Math.random() * 900) + 100;
  return `ACC${timestamp}${random}`;
};

const loadAccounts = (): BankAccount[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
};

const persistAccounts = (accounts: BankAccount[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
  } catch {
    // ignore
  }
};

const badgeClassForKYC = (isKYCVerified: boolean) =>
  isKYCVerified ? 'badge badge-kyc-verified' : 'badge badge-kyc-pending';

const BankingSystem: React.FC = () => {
  const [accounts, setAccounts] = useState<BankAccount[]>([]);
  const [activeTab, setActiveTab] = useState<TransactionType>('CREATE');
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Create account form
  const [name, setName] = useState('');
  const [initialDeposit, setInitialDeposit] = useState('');
  const [isKYCVerified, setIsKYCVerified] = useState(true);

  // Transaction forms
  const [depositAccountNo, setDepositAccountNo] = useState('');
  const [depositAmount, setDepositAmount] = useState('');

  const [withdrawAccountNo, setWithdrawAccountNo] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');

  const [transferFrom, setTransferFrom] = useState('');
  const [transferTo, setTransferTo] = useState('');
  const [transferAmount, setTransferAmount] = useState('');

  const totalBalance = useMemo(
    () => accounts.reduce((sum, a) => sum + a.balance, 0),
    [accounts]
  );

  const kycVerifiedCount = useMemo(
    () => accounts.filter(a => a.isKYCVerified).length,
    [accounts]
  );

  const lastNotification = notifications[notifications.length - 1];

  useEffect(() => {
    setAccounts(loadAccounts());
  }, []);

  useEffect(() => {
    if (!accounts.length) return;
    persistAccounts(accounts);
  }, [accounts]);

  const pushNotification = (message: string, variant: NotificationVariant) => {
    setNotifications(prev => [
      ...prev,
      { id: Date.now(), message, variant },
    ]);
  };

  const resetCreateForm = () => {
    setName('');
    setInitialDeposit('');
    setIsKYCVerified(true);
  };

  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      pushNotification('Account creation failed: Name is required.', 'error');
      return;
    }

    const amount = Number(initialDeposit || 0);
    if (Number.isNaN(amount) || amount < 0) {
      pushNotification(
        'Account creation failed: Initial deposit must be a positive number.',
        'error'
      );
      return;
    }

    const newAccount: BankAccount = {
      accountNo: generateAccountNo(),
      holderName: name.trim(),
      balance: amount,
      isKYCVerified,
    };

    setAccounts(prev => [...prev, newAccount]);
    pushNotification(
      `Account created successfully for ${newAccount.holderName} with account no. ${newAccount.accountNo}.`,
      'success'
    );
    resetCreateForm();
  };

  const findAccount = (accountNo: string) =>
    accounts.find(a => a.accountNo === accountNo);

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!depositAccountNo) {
      pushNotification('Deposit failed: Please select an account.', 'error');
      return;
    }

    const account = findAccount(depositAccountNo);
    if (!account) {
      pushNotification('Deposit failed: Account not found.', 'error');
      return;
    }

    const amount = Number(depositAmount);
    if (Number.isNaN(amount) || amount <= 0) {
      pushNotification(
        'Deposit failed: Amount must be a positive number.',
        'error'
      );
      return;
    }

    setAccounts(prev =>
      prev.map(a =>
        a.accountNo === account.accountNo
          ? { ...a, balance: a.balance + amount }
          : a
      )
    );
    pushNotification(
      `Deposit successful: ${formatCurrency(
        amount
      )} added to account ${account.accountNo}.`,
      'success'
    );
    setDepositAmount('');
  };

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();

    if (!withdrawAccountNo) {
      pushNotification('Withdrawal failed: Please select an account.', 'error');
      return;
    }

    const account = findAccount(withdrawAccountNo);
    if (!account) {
      pushNotification('Withdrawal failed: Account not found.', 'error');
      return;
    }

    const amount = Number(withdrawAmount);
    if (Number.isNaN(amount) || amount <= 0) {
      pushNotification(
        'Withdrawal failed: Amount must be a positive number.',
        'error'
      );
      return;
    }

    if (account.balance < amount) {
      pushNotification(
        'Withdrawal failed: Insufficient balance.',
        'error'
      );
      return;
    }

    setAccounts(prev =>
      prev.map(a =>
        a.accountNo === account.accountNo
          ? { ...a, balance: a.balance - amount }
          : a
      )
    );
    pushNotification(
      `Withdrawal successful: ${formatCurrency(
        amount
      )} debited from account ${account.accountNo}.`,
      'success'
    );
    setWithdrawAmount('');
  };

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();

    if (!transferFrom || !transferTo) {
      pushNotification(
        'Transfer failed: Please select both sender and receiver.',
        'error'
      );
      return;
    }

    if (transferFrom === transferTo) {
      pushNotification(
        'Transfer failed: Sender and receiver accounts cannot be the same.',
        'error'
      );
      return;
    }

    const sender = findAccount(transferFrom);
    const receiver = findAccount(transferTo);

    if (!sender || !receiver) {
      pushNotification(
        'Transfer failed: One or both accounts not found.',
        'error'
      );
      return;
    }

    // Mandatory KYC check
    if (!sender.isKYCVerified) {
      pushNotification(
        'Transfer failed: Sender account is not KYC verified.',
        'error'
      );
      return;
    }

    const amount = Number(transferAmount);
    if (Number.isNaN(amount) || amount <= 0) {
      pushNotification(
        'Transfer failed: Amount must be a positive number.',
        'error'
      );
      return;
    }

    // Mandatory balance validation
    if (sender.balance < amount) {
      pushNotification('Transfer failed: Insufficient balance.', 'error');
      return;
    }

    setAccounts(prev =>
      prev.map(a => {
        if (a.accountNo === sender.accountNo) {
          return { ...a, balance: a.balance - amount };
        }
        if (a.accountNo === receiver.accountNo) {
          return { ...a, balance: a.balance + amount };
        }
        return a;
      })
    );

    pushNotification(
      `Transfer successful: ${formatCurrency(
        amount
      )} sent from ${sender.holderName} (${sender.accountNo}) to ${
        receiver.holderName
      } (${receiver.accountNo}).`,
      'success'
    );
    setTransferAmount('');
  };

  return (
    <div className="app-root">
      <div className="gradient-overlay" />
      <div className="shell">
        <header className="shell-header">
          <div>
            <h1 className="app-title">SecureBank</h1>
            <p className="app-subtitle">
              Modern, secure banking simulation with KYC-verified transfers.
            </p>
          </div>
          <div className="shell-header-right">
            <div className="badge badge-soft">React + Vite</div>
            <div className="badge badge-soft">LocalStorage</div>
          </div>
        </header>

        <main className="shell-main">
          <section className="layout-main">
            <div className="left-column">
              <div className="glass-panel tabs-panel">
                <div className="tabs-header">
                  <button
                    className={`tab-chip ${
                      activeTab === 'CREATE' ? 'tab-chip-active' : ''
                    }`}
                    onClick={() => setActiveTab('CREATE')}
                  >
                    Create
                  </button>
                  <button
                    className={`tab-chip ${
                      activeTab === 'DEPOSIT' ? 'tab-chip-active' : ''
                    }`}
                    onClick={() => setActiveTab('DEPOSIT')}
                  >
                    Deposit
                  </button>
                  <button
                    className={`tab-chip ${
                      activeTab === 'WITHDRAW' ? 'tab-chip-active' : ''
                    }`}
                    onClick={() => setActiveTab('WITHDRAW')}
                  >
                    Withdraw
                  </button>
                  <button
                    className={`tab-chip ${
                      activeTab === 'TRANSFER' ? 'tab-chip-active' : ''
                    }`}
                    onClick={() => setActiveTab('TRANSFER')}
                  >
                    Transfer
                  </button>
                </div>

                <div className="tabs-body">
                  {activeTab === 'CREATE' && (
                    <form className="form" onSubmit={handleCreateAccount}>
                      <h2 className="panel-title">Create Account</h2>
                      <div className="form-grid">
                        <label className="form-field">
                          <span>Account holder name</span>
                          <input
                            type="text"
                            placeholder="e.g. John Doe"
                            value={name}
                            onChange={e => setName(e.target.value)}
                          />
                        </label>

                        <label className="form-field">
                          <span>Initial deposit (optional)</span>
                          <input
                            type="number"
                            min={0}
                            placeholder="e.g. 5000"
                            value={initialDeposit}
                            onChange={e => setInitialDeposit(e.target.value)}
                          />
                        </label>

                        <label className="form-field form-switch">
                          <div>
                            <span>KYC verified</span>
                            <p className="field-help">
                              Required to send money via transfer.
                            </p>
                          </div>
                          <input
                            type="checkbox"
                            checked={isKYCVerified}
                            onChange={e => setIsKYCVerified(e.target.checked)}
                          />
                        </label>
                      </div>

                      <button className="primary-button" type="submit">
                        Create account
                      </button>
                    </form>
                  )}

                  {activeTab === 'DEPOSIT' && (
                    <form className="form" onSubmit={handleDeposit}>
                      <h2 className="panel-title">Deposit Money</h2>
                      <div className="form-grid">
                        <label className="form-field">
                          <span>Select account</span>
                          <select
                            value={depositAccountNo}
                            onChange={e =>
                              setDepositAccountNo(e.target.value)
                            }
                          >
                            <option value="">Choose account</option>
                            {accounts.map(a => (
                              <option key={a.accountNo} value={a.accountNo}>
                                {a.holderName} ({a.accountNo}) —{' '}
                                {formatCurrency(a.balance)}
                              </option>
                            ))}
                          </select>
                        </label>

                        <label className="form-field">
                          <span>Amount</span>
                          <input
                            type="number"
                            min={1}
                            placeholder="e.g. 1000"
                            value={depositAmount}
                            onChange={e => setDepositAmount(e.target.value)}
                          />
                        </label>
                      </div>

                      <button className="primary-button" type="submit">
                        Deposit
                      </button>
                    </form>
                  )}

                  {activeTab === 'WITHDRAW' && (
                    <form className="form" onSubmit={handleWithdraw}>
                      <h2 className="panel-title">Withdraw Money</h2>
                      <div className="form-grid">
                        <label className="form-field">
                          <span>Select account</span>
                          <select
                            value={withdrawAccountNo}
                            onChange={e =>
                              setWithdrawAccountNo(e.target.value)
                            }
                          >
                            <option value="">Choose account</option>
                            {accounts.map(a => (
                              <option key={a.accountNo} value={a.accountNo}>
                                {a.holderName} ({a.accountNo}) —{' '}
                                {formatCurrency(a.balance)}
                              </option>
                            ))}
                          </select>
                        </label>

                        <label className="form-field">
                          <span>Amount</span>
                          <input
                            type="number"
                            min={1}
                            placeholder="e.g. 500"
                            value={withdrawAmount}
                            onChange={e => setWithdrawAmount(e.target.value)}
                          />
                        </label>
                      </div>

                      <button className="primary-button" type="submit">
                        Withdraw
                      </button>
                    </form>
                  )}

                  {activeTab === 'TRANSFER' && (
                    <form className="form" onSubmit={handleTransfer}>
                      <h2 className="panel-title">Transfer Money</h2>
                      <div className="form-grid">
                        <label className="form-field">
                          <span>Sender (must be KYC verified)</span>
                          <select
                            value={transferFrom}
                            onChange={e => setTransferFrom(e.target.value)}
                          >
                            <option value="">Choose sender account</option>
                            {accounts.map(a => (
                              <option key={a.accountNo} value={a.accountNo}>
                                {a.holderName} ({a.accountNo}) —{' '}
                                {formatCurrency(a.balance)}{' '}
                                {a.isKYCVerified ? '• KYC ✓' : '• KYC ✗'}
                              </option>
                            ))}
                          </select>
                        </label>

                        <label className="form-field">
                          <span>Receiver</span>
                          <select
                            value={transferTo}
                            onChange={e => setTransferTo(e.target.value)}
                          >
                            <option value="">Choose receiver account</option>
                            {accounts.map(a => (
                              <option key={a.accountNo} value={a.accountNo}>
                                {a.holderName} ({a.accountNo}) —{' '}
                                {formatCurrency(a.balance)}
                              </option>
                            ))}
                          </select>
                        </label>

                        <label className="form-field">
                          <span>Amount</span>
                          <input
                            type="number"
                            min={1}
                            placeholder="e.g. 1000"
                            value={transferAmount}
                            onChange={e => setTransferAmount(e.target.value)}
                          />
                        </label>
                      </div>

                      <button className="primary-button" type="submit">
                        Transfer
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>

            <div className="right-column">
              <div className="glass-panel stats-panel">
                <h2 className="panel-title">Overview</h2>
                <div className="stats-grid">
                  <div className="stat-card">
                    <span className="stat-label">Total Accounts</span>
                    <span className="stat-value">{accounts.length}</span>
                  </div>
                  <div className="stat-card">
                    <span className="stat-label">Total Balance</span>
                    <span className="stat-value">
                      {formatCurrency(totalBalance)}
                    </span>
                  </div>
                  <div className="stat-card">
                    <span className="stat-label">KYC Verified</span>
                    <span className="stat-value">{kycVerifiedCount}</span>
                  </div>
                </div>
              </div>

              <div className="glass-panel accounts-panel">
                <div className="accounts-header">
                  <h2 className="panel-title">Accounts</h2>
                  <span className="badge badge-soft">
                    {accounts.length ? 'Live' : 'No accounts yet'}
                  </span>
                </div>
                <div className="accounts-grid">
                  {accounts.map(account => (
                    <article
                      key={account.accountNo}
                      className="account-card fade-in"
                    >
                      <header className="account-header">
                        <div>
                          <h3>{account.holderName}</h3>
                          <p className="account-no">{account.accountNo}</p>
                        </div>
                        <span className={badgeClassForKYC(
                          account.isKYCVerified
                        )}>
                          {account.isKYCVerified ? 'KYC Verified' : 'KYC Pending'}
                        </span>
                      </header>
                      <p className="account-balance">
                        {formatCurrency(account.balance)}
                      </p>
                    </article>
                  ))}
                  {!accounts.length && (
                    <p className="empty-state">
                      No accounts created yet. Use the Create tab to get
                      started.
                    </p>
                  )}
                </div>
              </div>

              <div className="glass-panel notification-panel">
                <h2 className="panel-title">Notifications</h2>
                {lastNotification ? (
                  <div
                    className={`notification notification-${lastNotification.variant}`}
                  >
                    <span>{lastNotification.message}</span>
                  </div>
                ) : (
                  <p className="empty-state">
                    All set! Perform any action to see updates here in real
                    time.
                  </p>
                )}
              </div>
            </div>
          </section>
        </main>

        <footer className="shell-footer">
          <span>SecureBank &copy; {new Date().getFullYear()}</span>
          <span>Built with React, Vite &amp; localStorage</span>
        </footer>
      </div>
    </div>
  );
};

export default BankingSystem;

