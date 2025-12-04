import { OrderDetail } from "../OrderDetail";

// todo: remove mock functionality
const mockOrder = {
  id: "1001",
  customerName: "Ahmed Hassan",
  customerPhone: "+966 50 123 4567",
  customerEmail: "ahmed@email.com",
  services: [
    { name: "Wash & Fold", price: 15, quantity: 2 },
    { name: "Ironing", price: 8, quantity: 3 },
  ],
  status: "in_progress" as const,
  paymentStatus: "pending" as const,
  pickupDate: "Dec 3, 2024",
  deliveryDate: "Dec 5, 2024",
  createdAt: "Dec 3, 2024 10:30 AM",
  notes: "Please handle the silk shirt with care.",
};

export default function OrderDetailExample() {
  return (
    <OrderDetail
      order={mockOrder}
      onBack={() => console.log("Go back")}
      onUpdateStatus={(status) => console.log("Update status to:", status)}
      onPrintInvoice={() => console.log("Print invoice")}
    />
  );
}
