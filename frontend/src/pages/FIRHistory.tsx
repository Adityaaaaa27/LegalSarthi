import { useState } from "react";
import FIRTable from "@/components/FIRTable";
import { firHistory } from "@/data/mockData";
import { Search } from "lucide-react";

const categories = ["All", "Theft", "Assault", "Fraud", "Domestic Violence", "Cybercrime", "Robbery", "Kidnapping"];

const FIRHistory = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = firHistory.filter((fir) => {
    const matchesSearch = fir.complainant.toLowerCase().includes(search.toLowerCase()) ||
      fir.id.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || fir.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-brown-dark mb-6">FIR History</h1>

      <div className="bg-card border rounded-xl p-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border rounded-md pl-9 pr-3 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder="Search by ID or name..."
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border rounded-md px-3 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <FIRTable data={filtered} />
      </div>
    </div>
  );
};

export default FIRHistory;
