import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { StatusBadge, OrderStatus, PaymentStatus } from "./StatusBadge";
import { Eye, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/lib/i18n";

export interface Order {
  id: string;
  customerName: string;
  services: string[];
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  pickupDate: string;
  deliveryDate: string;
}

interface OrdersTableProps {
  orders: Order[];
  onViewOrder?: (orderId: string) => void;
  onUpdateStatus?: (orderId: string, status: OrderStatus) => void;
}

export function OrdersTable({ orders, onViewOrder, onUpdateStatus }: OrdersTableProps) {
  const { t, isRTL } = useLanguage();
  
  return (
    <div className="rounded-md border" dir={isRTL ? "rtl" : "ltr"}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-right' : 'text-left'}`}>{t.orders.orderId}</TableHead>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-right' : 'text-left'}`}>{t.orders.customer}</TableHead>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-right' : 'text-left'}`}>{t.orders.services}</TableHead>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-right' : 'text-left'}`}>{t.common.amount}</TableHead>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-right' : 'text-left'}`}>{t.common.status}</TableHead>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-right' : 'text-left'}`}>{t.orders.paymentStatus}</TableHead>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-right' : 'text-left'}`}>{t.orders.deliveryDate}</TableHead>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-left' : 'text-right'}`}>{t.common.actions}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id} className="hover-elevate" data-testid={`row-order-${order.id}`}>
              <TableCell className={`font-medium ${isRTL ? 'text-right' : 'text-left'}`} data-testid={`text-order-id-${order.id}`}>
                <span dir="ltr">#{order.id}</span>
              </TableCell>
              <TableCell className={isRTL ? 'text-right' : 'text-left'}>{order.customerName}</TableCell>
              <TableCell className={isRTL ? 'text-right' : 'text-left'}>
                <span className="text-sm text-muted-foreground">
                  {order.services.join(", ")}
                </span>
              </TableCell>
              <TableCell className={`font-medium ${isRTL ? 'text-right' : 'text-left'}`} dir="ltr">${order.totalAmount.toFixed(2)}</TableCell>
              <TableCell className={isRTL ? 'text-right' : 'text-left'}>
                <StatusBadge status={order.status} type="order" />
              </TableCell>
              <TableCell className={isRTL ? 'text-right' : 'text-left'}>
                <StatusBadge status={order.paymentStatus} type="payment" />
              </TableCell>
              <TableCell className={`text-muted-foreground ${isRTL ? 'text-right' : 'text-left'}`}>{order.deliveryDate}</TableCell>
              <TableCell className={isRTL ? 'text-left' : 'text-right'}>
                <div className={`flex items-center gap-1 ${isRTL ? 'justify-start flex-row-reverse' : 'justify-end'}`}>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onViewOrder?.(order.id)}
                    data-testid={`button-view-order-${order.id}`}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" data-testid={`button-order-menu-${order.id}`}>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align={isRTL ? "start" : "end"}>
                      <DropdownMenuItem onClick={() => onUpdateStatus?.(order.id, "in_progress")}>
                        {t.orders.markInProgress}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onUpdateStatus?.(order.id, "ready")}>
                        {t.orders.markReady}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onUpdateStatus?.(order.id, "delivered")}>
                        {t.orders.markDelivered}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
