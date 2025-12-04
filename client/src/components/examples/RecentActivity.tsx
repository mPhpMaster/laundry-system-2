import { RecentActivity } from "../RecentActivity";

// todo: remove mock functionality
const mockActivities = [
  {
    id: "1",
    orderId: "1005",
    customerName: "Layla Ibrahim",
    action: "Order marked as ready for pickup",
    status: "ready" as const,
    timestamp: "5 minutes ago",
  },
  {
    id: "2",
    orderId: "1004",
    customerName: "Khalid Omar",
    action: "Processing started",
    status: "in_progress" as const,
    timestamp: "15 minutes ago",
  },
  {
    id: "3",
    orderId: "1003",
    customerName: "Noor Salem",
    action: "New order received",
    status: "received" as const,
    timestamp: "30 minutes ago",
  },
  {
    id: "4",
    orderId: "1002",
    customerName: "Ahmed Hassan",
    action: "Order delivered to customer",
    status: "delivered" as const,
    timestamp: "1 hour ago",
  },
];

export default function RecentActivityExample() {
  return (
    <RecentActivity
      activities={mockActivities}
      onViewOrder={(id) => console.log("View order:", id)}
    />
  );
}
