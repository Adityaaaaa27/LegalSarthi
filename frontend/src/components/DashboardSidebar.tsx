import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, FilePlus, History, BarChart3, LogOut, Scale } from "lucide-react";

const menuItems = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Create FIR", path: "/dashboard/create-fir", icon: FilePlus },
  { label: "FIR History", path: "/dashboard/history", icon: History },
  { label: "Analytics", path: "/dashboard/analytics", icon: BarChart3 },
];

const DashboardSidebar = () => {
  const location = useLocation();

  return (
    <aside className="w-64 min-h-screen bg-brown-primary flex flex-col shrink-0">
      <div className="px-6 py-5 flex items-center gap-3">
        <Scale className="h-6 w-6 text-primary-foreground" />
        <span className="text-lg font-bold text-primary-foreground tracking-wide">LegalSarthi</span>
      </div>

      <nav className="flex-1 mt-4">
        {menuItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-6 py-3 text-sm transition-colors ${
                active
                  ? "bg-sidebar-accent text-primary-foreground border-l-4 border-red-deep font-semibold"
                  : "text-primary-foreground/80 hover:bg-sidebar-accent hover:text-primary-foreground border-l-4 border-transparent"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <Link
        to="/"
        className="flex items-center gap-3 px-6 py-4 text-primary-foreground/80 hover:text-primary-foreground text-sm transition-colors border-t border-sidebar-border"
      >
        <LogOut className="h-4 w-4" />
        Logout
      </Link>
    </aside>
  );
};

export default DashboardSidebar;
