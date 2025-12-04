import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/lib/i18n";

export type OrderStatus = "received" | "in_progress" | "ready" | "delivered";
export type PaymentStatus = "pending" | "paid";

interface StatusBadgeProps {
  status: OrderStatus | PaymentStatus;
  type?: "order" | "payment";
}

const orderStatusStyles: Record<OrderStatus, string> = {
  received: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  in_progress: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  ready: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  delivered: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
};

const paymentStatusStyles: Record<PaymentStatus, string> = {
  pending: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  paid: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200",
};

export function StatusBadge({ status, type = "order" }: StatusBadgeProps) {
  const { t } = useLanguage();
  
  const getLabel = () => {
    if (type === "order") {
      const orderStatusLabels: Record<OrderStatus, string> = {
        received: t.orderStatus.received,
        in_progress: t.orderStatus.inProgress,
        ready: t.orderStatus.ready,
        delivered: t.orderStatus.delivered,
      };
      return orderStatusLabels[status as OrderStatus];
    } else {
      const paymentStatusLabels: Record<PaymentStatus, string> = {
        pending: t.paymentStatus.pending,
        paid: t.paymentStatus.paid,
      };
      return paymentStatusLabels[status as PaymentStatus];
    }
  };

  const className = type === "order" 
    ? orderStatusStyles[status as OrderStatus] 
    : paymentStatusStyles[status as PaymentStatus];

  return (
    <Badge 
      variant="secondary" 
      className={`${className} font-medium`}
      data-testid={`badge-status-${status}`}
    >
      {getLabel()}
    </Badge>
  );
}
