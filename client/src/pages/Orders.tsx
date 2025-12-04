import { useState } from "react";
import { OrdersTable, Order } from "@/components/OrdersTable";
import { OrderDetail } from "@/components/OrderDetail";
import { CreateOrderDialog } from "@/components/CreateOrderDialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter } from "lucide-react";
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
  {
    id: "1005",
    customerName: "Layla Ibrahim",
    services: ["Wash & Fold", "Dry Clean"],
    totalAmount: 95.00,
    status: "in_progress",
    paymentStatus: "pending",
    pickupDate: "Dec 3, 2024",
    deliveryDate: "Dec 6, 2024",
  },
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

export default function Orders() {
  const { t, isRTL } = useLanguage();
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [createOrderOpen, setCreateOrderOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredOrders = mockOrders.filter((order) => {
    const matchesSearch =
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.includes(searchQuery);
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
          <h1 className="text-2xl font-semibold">{t.orders.title}</h1>
          <p className="text-muted-foreground">{t.orders.subtitle}</p>
        </div>
        <CreateOrderDialog open={createOrderOpen} onOpenChange={setCreateOrderOpen} />
      </div>

      <div className={`flex items-center gap-4 flex-wrap ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className="relative flex-1 min-w-[250px] max-w-md">
          <Search className={`absolute top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground ${isRTL ? 'right-3' : 'left-3'}`} />
          <Input
            placeholder={t.orders.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={isRTL ? 'pr-10' : 'pl-10'}
            data-testid="input-search-orders"
          />
        </div>
        <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[160px]" data-testid="select-status-filter">
              <SelectValue placeholder={t.orders.filterByStatus} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t.orders.allStatus}</SelectItem>
              <SelectItem value="received">{t.orderStatus.received}</SelectItem>
              <SelectItem value="in_progress">{t.orderStatus.inProgress}</SelectItem>
              <SelectItem value="ready">{t.orderStatus.ready}</SelectItem>
              <SelectItem value="delivered">{t.orderStatus.delivered}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <OrdersTable
        orders={filteredOrders}
        onViewOrder={(id) => setSelectedOrderId(id)}
        onUpdateStatus={(id, status) => console.log("Update:", id, status)}
      />

      {filteredOrders.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">{t.orders.noOrdersFound}</p>
        </div>
      )}
    </div>
  );
}
