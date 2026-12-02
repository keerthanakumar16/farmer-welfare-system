
import {
  LayoutDashboard,
  Users,
  Sprout,
  Wallet,
  ArrowLeftRight,
  ShieldCheck,
  Settings,
  LogOut
} from "lucide-react";

const menu = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Farmers", icon: Users },
  { name: "Welfare Schemes", icon: Sprout },
  { name: "Fund Distribution", icon: Wallet },
  { name: "Transactions", icon: ArrowLeftRight },
  { name: "Verification", icon: ShieldCheck }
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">🌱</div>
        <div>
          <h2>AgriChain</h2>
          <span>Welfare Platform</span>
        </div>
      </div>

      <p className="menu-label">MAIN MENU</p>

      <nav>
        {menu.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              className={`menu-item ${index === 0 ? "active" : ""}`}
              key={item.name}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </div>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="menu-item">
          <Settings size={19} />
          <span>Settings</span>
        </div>
        <div className="menu-item">
          <LogOut size={19} />
          <span>Logout</span>
        </div>
        <div className="admin-profile">
          <div className="avatar">A</div>
          <div>
            <strong>Administrator</strong>
            <small>Government Admin</small>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
