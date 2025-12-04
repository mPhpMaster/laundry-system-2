import { useState } from "react";
import { MetricCard } from "@/components/MetricCard";
import { OrdersTable, Order } from "@/components/OrdersTable";
import { RecentActivity } from "@/components/RecentActivity";
import { RevenueChart } from "@/components/RevenueChart";
import { CreateOrderDialog } from "@/components/CreateOrderDialog";
import { OrderDetail } from "@/components/OrderDetail";
import { ShoppingBag, DollarSign, Users, Clock } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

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
];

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
];

const mockRevenueData = [
  { date: "Mon", revenue: 420 },
  { date: "Tue", revenue: 580 },
  { date: "Wed", revenue: 350 },
  { date: "Thu", revenue: 720 },
  { date: "Fri", revenue: 890 },
  { date: "Sat", revenue: 1250 },
  { date: "Sun", revenue: 650 },
];

const mockOrderDetail = {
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

export default function Dashboard() {
  const { t, isRTL } = useLanguage();
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [createOrderOpen, setCreateOrderOpen] = useState(false);

  if (selectedOrderId) {
    return (
      <OrderDetail
        order={mockOrderDetail}
        onBack={() => setSelectedOrderId(null)}
        onUpdateStatus={(status) => console.log("Update status:", status)}
        onPrintInvoice={() => console.log("Print invoice")}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className={`flex items-center justify-between gap-4 flex-wrap ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className={isRTL ? 'text-right' : 'text-left'}>
          <h1 className="text-2xl font-semibold">{t.dashboard.title}</h1>
          <p className="text-muted-foreground">{t.dashboard.welcome}</p>
        </div>
        <CreateOrderDialog open={createOrderOpen} onOpenChange={setCreateOrderOpen} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title={t.dashboard.todaysOrders}
          value={24}
          trend={{ value: 12, isPositive: true }}
          icon={ShoppingBag}
        />
        <MetricCard
          title={t.dashboard.revenue}
          value="$1,250"
          trend={{ value: 8, isPositive: true }}
          icon={DollarSign}
        />
        <MetricCard
          title={t.dashboard.activeCustomers}
          value={156}
          trend={{ value: 5, isPositive: true }}
          icon={Users}
        />
        <MetricCard
          title={t.dashboard.pendingItems}
          value={18}
          trend={{ value: 3, isPositive: false }}
          icon={Clock}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart data={mockRevenueData} />
        </div>
        <div>
          <RecentActivity
            activities={mockActivities}
            onViewOrder={(id) => setSelectedOrderId(id)}
          />
        </div>
      </div>

      <div>
        <h2 className={`text-lg font-semibold mb-4 ${isRTL ? 'text-right' : 'text-left'}`}>{t.dashboard.recentOrders}</h2>
        <OrdersTable
          orders={mockOrders}
          onViewOrder={(id) => setSelectedOrderId(id)}
          onUpdateStatus={(id, status) => console.log("Update:", id, status)}
        />
      </div>
    </div>
  );
}
