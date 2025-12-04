import { MetricCard } from "../MetricCard";
import { ShoppingBag, DollarSign, Users, Clock } from "lucide-react";

export default function MetricCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCard
        title="Today's Orders"
        value={24}
        trend={{ value: 12, isPositive: true }}
        icon={ShoppingBag}
      />
      <MetricCard
        title="Revenue"
        value="$1,250"
        trend={{ value: 8, isPositive: true }}
        icon={DollarSign}
      />
      <MetricCard
        title="Active Customers"
        value={156}
        trend={{ value: 5, isPositive: true }}
        icon={Users}
      />
      <MetricCard
        title="Pending Items"
        value={18}
        trend={{ value: 3, isPositive: false }}
        icon={Clock}
      />
    </div>
  );
}
