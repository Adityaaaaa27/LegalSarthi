import StatCard from "@/components/StatCard";
import FIRTable from "@/components/FIRTable";
import { dashboardStats, recentFIRs } from "@/data/mockData";

const Dashboard = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-brown-dark mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} change={stat.change} />
        ))}
      </div>

      <div className="bg-card border rounded-xl p-6">
        <h2 className="text-lg font-semibold text-brown-dark mb-4">Recent FIRs</h2>
        <FIRTable data={recentFIRs} />
      </div>
    </div>
  );
};

export default Dashboard;
