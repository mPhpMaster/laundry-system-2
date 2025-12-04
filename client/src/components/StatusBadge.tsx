import { Badge } from "@/components/ui/badge";

export type OrderStatus = "received" | "in_progress" | "ready" | "delivered";
export type PaymentStatus = "pending" | "paid";

interface StatusBadgeProps {
  status: OrderStatus | PaymentStatus;
  type?: "order" | "payment";
}

const orderStatusConfig: Record<OrderStatus, { label: string; className: string }> = {
  received: {
    label: "Received",
    className: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  },
  in_progress: {
    label: "In Progress",
    className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  },
  ready: {
    label: "Ready",
    className: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  },
  delivered: {
    label: "Delivered",
    className: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
  },
};

const paymentStatusConfig: Record<PaymentStatus, { label: string; className: string }> = {
  pending: {
    label: "Pending",
    className: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  },
  paid: {
    label: "Paid",
    className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200",
  },
};

export function StatusBadge({ status, type = "order" }: StatusBadgeProps) {
  const config = type === "order" 
    ? orderStatusConfig[status as OrderStatus] 
    : paymentStatusConfig[status as PaymentStatus];

  return (
    <Badge 
      variant="secondary" 
      className={`${config.className} font-medium`}
      data-testid={`badge-status-${status}`}
    >
      {config.label}
    </Badge>
  );
}
