interface StatCardProps {
  label: string;
  value: string;
  change?: string;
}

const StatCard = ({ label, value, change }: StatCardProps) => {
  return (
    <div className="bg-card border rounded-xl p-6 text-center">
      <p className="text-3xl font-bold text-brown-dark">{value}</p>
      {change && (
        <span className={`text-xs font-medium ${change.startsWith("+") ? "text-green-600" : "text-red-deep"}`}>
          {change}
        </span>
      )}
      <p className="text-muted-foreground text-sm mt-1">{label}</p>
    </div>
  );
};

export default StatCard;
