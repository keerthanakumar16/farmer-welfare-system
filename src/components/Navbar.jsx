
import { Search, Bell, ChevronDown } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <div>
        <p className="welcome">Welcome back, Administrator 👋</p>
        <span className="date">Here's your welfare distribution overview.</span>
      </div>

      <div className="nav-actions">
        <div className="search-box">
          <Search size={18} />
          <input placeholder="Search anything..." />
        </div>

        <button className="notification">
          <Bell size={19} />
        </button>

        <div className="wallet-status">
          <span className="online-dot"></span>
          Wallet Connected
          <ChevronDown size={15} />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
