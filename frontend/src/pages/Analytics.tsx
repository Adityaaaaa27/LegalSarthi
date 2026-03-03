import StatCard from "@/components/StatCard";
import { ipcFrequency } from "@/data/mockData";
import { BarChart3, TrendingUp } from "lucide-react";

const Analytics = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-brown-dark mb-6">Analytics</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard label="Total FIRs Filed" value="1,247" />
        <StatCard label="This Month" value="89" change="+8%" />
        <StatCard label="Avg Confidence" value="91.3%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Crime Distribution Placeholder */}
        <div className="bg-card border rounded-xl p-6">
          <h2 className="text-lg font-semibold text-brown-dark mb-4 flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Crime Distribution
          </h2>
          <div className="h-48 flex items-center justify-center border border-dashed rounded-lg text-muted-foreground text-sm">
            Chart placeholder — connect charting library to visualize
          </div>
        </div>

        {/* IPC Frequency */}
        <div className="bg-card border rounded-xl p-6">
          <h2 className="text-lg font-semibold text-brown-dark mb-4">IPC Section Frequency</h2>
          <div className="space-y-3">
            {ipcFrequency.map((item) => (
              <div key={item.section} className="flex items-center justify-between">
                <span className="text-sm">{item.section}</span>
                <div className="flex items-center gap-3">
                  <div className="w-24 bg-secondary rounded-full h-2">
                    <div className="bg-brown-primary h-2 rounded-full" style={{ width: `${(item.count / 245) * 100}%` }} />
                  </div>
                  <span className="text-sm font-medium w-8 text-right">{item.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Trend Placeholder */}
        <div className="bg-card border rounded-xl p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold text-brown-dark mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Monthly Filing Trend
          </h2>
          <div className="h-48 flex items-center justify-center border border-dashed rounded-lg text-muted-foreground text-sm">
            Trend chart placeholder — connect charting library to visualize
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
