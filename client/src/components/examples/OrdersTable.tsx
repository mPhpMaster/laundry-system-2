import { OrdersTable, Order } from "../OrdersTable";

// todo: remove mock functionality
const mockOrders: Order[] = [
  {
    id: "1001",
    customerName: "Ahmed Hassan",
    services: ["Wash & Fold", "Ironing"],
    totalAmount: 45.00,
    status: "received",
    paymentStatus: "pending",
    pickupDate: "Dec 3, 2024",
    deliveryDate: "Dec 5, 2024",
  },
  {
    id: "1002",
    customerName: "Sara Mohammed",
    services: ["Dry Clean"],
    totalAmount: 85.50,
    status: "in_progress",
    paymentStatus: "paid",
    pickupDate: "Dec 2, 2024",
    deliveryDate: "Dec 4, 2024",
  },
  {
    id: "1003",
    customerName: "Omar Ali",
    services: ["Wash & Fold", "Stain Removal"],
    totalAmount: 62.00,
    status: "ready",
    paymentStatus: "paid",
    pickupDate: "Dec 1, 2024",
    deliveryDate: "Dec 3, 2024",
  },
  {
    id: "1004",
    customerName: "Fatima Khalid",
    services: ["Ironing"],
    totalAmount: 25.00,
    status: "delivered",
    paymentStatus: "paid",
    pickupDate: "Nov 30, 2024",
    deliveryDate: "Dec 2, 2024",
  },
];

export default function OrdersTableExample() {
  return (
    <OrdersTable
      orders={mockOrders}
      onViewOrder={(id) => console.log("View order:", id)}
      onUpdateStatus={(id, status) => console.log("Update order:", id, "to", status)}
    />
  );
}
