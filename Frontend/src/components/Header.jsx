// components/Header.jsx

export default function Header() {
  return (
    <div className="header">
      <div className="header-left">
        <div className="logo-icon">⚙</div>
        <div>
          <h1>EdgeGuard PM</h1>
          <p>PREDICTIVE MAINTENANCE SYSTEM &nbsp;|&nbsp; EDGE AI</p>
        </div>
      </div>
      <div className="status-badge">
        <div className="pulse-dot"></div>
        SYSTEM ONLINE
      </div>
    </div>
  )
}
