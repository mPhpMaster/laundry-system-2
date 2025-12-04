import { StatusBadge } from "../StatusBadge";

export default function StatusBadgeExample() {
  return (
    <div className="flex flex-wrap gap-2">
      <StatusBadge status="received" type="order" />
      <StatusBadge status="in_progress" type="order" />
      <StatusBadge status="ready" type="order" />
      <StatusBadge status="delivered" type="order" />
      <StatusBadge status="pending" type="payment" />
      <StatusBadge status="paid" type="payment" />
    </div>
  );
}
