import { Routes, Route, NavLink } from "react-router-dom";
import { Home, ScanBarcode, ClockFading } from "lucide-react";
import ScanPage from "./pages/ScanPage";
import InventoryPage from "./features/inventory/InventoryPage";
import ExpiringPage from "./pages/ExpiringPage";

const navItems = [
  { to: "/", label: "Inventory", icon: Home },
  { to: "/scan", label: "Scan", icon: ScanBarcode },
  { to: "/expiring", label: "Expiring", icon: ClockFading },
];

export default function App() {
  return (
    <div className="flex flex-col h-svh max-w-lg mx-auto bg-white">
      <main className="flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<InventoryPage />} />
          <Route path="/scan" element={<ScanPage />} />
          <Route path="/expiring" element={<ExpiringPage />} />
        </Routes>
      </main>

      <nav className="flex border-t border-gray-200 bg-white">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-1 py-3 text-xs font-medium transition-colors ${
                isActive ? "text-slate-900" : "text-gray-400"
              }`
            }
          >
            <Icon size={22} />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
