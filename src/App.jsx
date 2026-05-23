import { useState } from "react"

function App() {
  const [page, setPage] = useState("dashboard")

  const [client, setClient] = useState("")
  const [email, setEmail] = useState("")
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")

  const [invoices, setInvoices] = useState([
    {
      client: "TechNova Ltd",
      amount: "₦250,000",
      status: "Paid"
    },
    {
      client: "Apex Digital",
      amount: "₦120,000",
      status: "Pending"
    }
  ])

  const createInvoice = () => {
    if (!client || !email || !amount || !description) {
      alert("Please fill all fields")
      return
    }

    const newInvoice = {
      client,
      amount: `₦${amount}`,
      status: "Pending"
    }

    setInvoices([newInvoice, ...invoices])

    setClient("")
    setEmail("")
    setAmount("")
    setDescription("")

    alert("Invoice Created Successfully")
  }

  return (
    <div style={styles.app}>
      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>💎 COBALTS PAY</h2>

        <button
          style={styles.navBtn}
          onClick={() => setPage("dashboard")}
        >
          📊 Dashboard
        </button>

        <button
          style={styles.navBtn}
          onClick={() => setPage("create")}
        >
          🧾 Create Invoice
        </button>

        <button
          style={styles.navBtn}
          onClick={() => setPage("payments")}
        >
          💳 Payments
        </button>

        <button
          style={styles.navBtn}
          onClick={() => setPage("settings")}
        >
          ⚙ Settings
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div style={styles.content}>
        {page === "dashboard" && (
          <Dashboard invoices={invoices} />
        )}

        {page === "create" && (
          <div>
            <h1>🧾 Create New Invoice</h1>

            <div style={styles.form}>
              <input
                style={styles.input}
                placeholder="Client Name"
                value={client}
                onChange={(e) => setClient(e.target.value)}
              />

              <input
                style={styles.input}
                placeholder="Client Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                style={styles.input}
                placeholder="Invoice Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />

              <textarea
                style={styles.textarea}
                placeholder="Invoice Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <button
                style={styles.createBtn}
                onClick={createInvoice}
              >
                Create Invoice
              </button>
            </div>
          </div>
        )}

        {page === "payments" && (
          <Payments invoices={invoices} />
        )}

        {page === "settings" && (
          <Settings />
        )}
      </div>
    </div>
  )
}

// DASHBOARD
function Dashboard({ invoices }) {
  return (
    <div>
      <h1>📊 Invoice Dashboard</h1>

      <div style={styles.cardGrid}>
        <div style={{ ...styles.card, background: "#2563eb" }}>
          <h2>{invoices.length}</h2>
          <p>Total Invoices</p>
        </div>

        <div style={{ ...styles.card, background: "#22c55e" }}>
          <h2>₦1.2M</h2>
          <p>Total Revenue</p>
        </div>

        <div style={{ ...styles.card, background: "#f97316" }}>
          <h2>12</h2>
          <p>Pending Payments</p>
        </div>

        <div style={{ ...styles.card, background: "#a855f7" }}>
          <h2>98%</h2>
          <p>Payment Success</p>
        </div>
      </div>

      <h2 style={{ marginTop: "40px" }}>
        Recent Invoices
      </h2>

      {invoices.map((invoice, index) => (
        <div key={index} style={styles.invoiceCard}>
          <div>
            <h3>{invoice.client}</h3>
            <p>{invoice.amount}</p>
          </div>

          <span
            style={{
              color:
                invoice.status === "Paid"
                  ? "green"
                  : "orange",
              fontWeight: "bold"
            }}
          >
            {invoice.status}
          </span>
        </div>
      ))}
    </div>
  )
}

// PAYMENTS PAGE
function Payments({ invoices }) {
  return (
    <div>
      <h1>💳 Payment Records</h1>

      {invoices.map((invoice, index) => (
        <div key={index} style={styles.paymentCard}>
          <h3>{invoice.client}</h3>

          <p>Amount: {invoice.amount}</p>

          <p>Status: {invoice.status}</p>

          <button style={styles.payBtn}>
            View Invoice
          </button>
        </div>
      ))}
    </div>
  )
}

// SETTINGS PAGE
function Settings() {
  return (
    <div>
      <h1>⚙ Settings</h1>

      <div style={styles.settingsBox}>
        <p>Email Notifications: Enabled</p>

        <p>Invoice Auto Reminder: ON</p>

        <p>Payment Gateway: Connected</p>

        <p>System Version: v1.0</p>
      </div>
    </div>
  )
}

// STYLES
const styles = {
  app: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "Arial"
  },

  sidebar: {
    width: "260px",
    background: "#020617",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },

  logo: {
    color: "#38bdf8",
    marginBottom: "25px"
  },

  navBtn: {
    padding: "14px",
    border: "none",
    borderRadius: "12px",
    background: "#0f172a",
    color: "white",
    cursor: "pointer",
    textAlign: "left",
    fontSize: "15px"
  },

  content: {
    flex: 1,
    padding: "30px",
    background: "#f8fafc"
  },

  cardGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginTop: "20px"
  },

  card: {
    padding: "25px",
    borderRadius: "18px",
    color: "white",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.15)"
  },

  invoiceCard: {
    background: "white",
    padding: "20px",
    borderRadius: "14px",
    marginTop: "15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0px 2px 8px rgba(0,0,0,0.08)"
  },

  paymentCard: {
    background: "white",
    padding: "20px",
    borderRadius: "14px",
    marginTop: "15px",
    boxShadow: "0px 2px 8px rgba(0,0,0,0.08)"
  },

  form: {
    marginTop: "25px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    maxWidth: "500px"
  },

  input: {
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #cbd5e1",
    fontSize: "15px"
  },

  textarea: {
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #cbd5e1",
    minHeight: "120px",
    fontSize: "15px"
  },

  createBtn: {
    padding: "14px",
    border: "none",
    borderRadius: "12px",
    background: "#2563eb",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "16px"
  },

  payBtn: {
    marginTop: "12px",
    padding: "10px 18px",
    border: "none",
    borderRadius: "10px",
    background: "#22c55e",
    color: "white",
    cursor: "pointer"
  },

  settingsBox: {
    background: "white",
    padding: "20px",
    borderRadius: "14px",
    marginTop: "20px",
    boxShadow: "0px 2px 8px rgba(0,0,0,0.08)"
  }
}

export default App