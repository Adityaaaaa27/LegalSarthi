interface FIR {
  id: string;
  complainant: string;
  category: string;
  ipc: string;
  date: string;
  status: string;
}

interface FIRTableProps {
  data: FIR[];
}

const statusColor = (status: string) => {
  switch (status) {
    case "Filed": return "bg-green-100 text-green-800";
    case "Pending": return "bg-yellow-100 text-yellow-800";
    case "Under Review": return "bg-blue-100 text-blue-800";
    default: return "bg-secondary text-secondary-foreground";
  }
};

const FIRTable = ({ data }: FIRTableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-left">
            <th className="py-3 px-4 font-semibold text-brown-dark">FIR ID</th>
            <th className="py-3 px-4 font-semibold text-brown-dark">Complainant</th>
            <th className="py-3 px-4 font-semibold text-brown-dark">Category</th>
            <th className="py-3 px-4 font-semibold text-brown-dark">IPC</th>
            <th className="py-3 px-4 font-semibold text-brown-dark">Date</th>
            <th className="py-3 px-4 font-semibold text-brown-dark">Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((fir) => (
            <tr key={fir.id} className="border-b hover:bg-secondary/50 transition-colors">
              <td className="py-3 px-4 font-medium">{fir.id}</td>
              <td className="py-3 px-4">{fir.complainant}</td>
              <td className="py-3 px-4">{fir.category}</td>
              <td className="py-3 px-4 text-muted-foreground">{fir.ipc}</td>
              <td className="py-3 px-4">{fir.date}</td>
              <td className="py-3 px-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColor(fir.status)}`}>
                  {fir.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FIRTable;
