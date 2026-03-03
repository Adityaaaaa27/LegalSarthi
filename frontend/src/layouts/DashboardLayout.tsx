import { Outlet } from "react-router-dom";
import DashboardSidebar from "@/components/DashboardSidebar";
import { User, ChevronDown } from "lucide-react";

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen w-full">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col">
        <header className="nav-dark px-6 py-3 flex items-center justify-end">
          <div className="flex items-center gap-2 text-sm">
            <User className="h-4 w-4" />
            <span>Inspector Sharma</span>
            <ChevronDown className="h-3 w-3" />
          </div>
        </header>
        <main className="flex-1 p-6 bg-secondary/30">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
