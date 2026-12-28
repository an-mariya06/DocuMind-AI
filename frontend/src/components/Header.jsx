
import { Search, Bell } from "lucide-react";

export default function Header() {
  return (
    <header className="header">
      <div>
        <h2>Dashboard</h2>
        <p>Welcome back! Here's your document overview.</p>
      </div>

      <div className="header-actions">
        <div className="search-box">
          <Search size={18} />
          <input placeholder="Search documents..." />
        </div>

        <button className="icon-button">
          <Bell size={20} />
        </button>
      </div>
    </header>
  );
}
