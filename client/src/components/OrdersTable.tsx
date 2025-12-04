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
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-xs font-semibold uppercase tracking-wide">Order ID</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide">Customer</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide">Services</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide">Amount</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide">Status</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide">Payment</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide">Delivery Date</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id} className="hover-elevate" data-testid={`row-order-${order.id}`}>
              <TableCell className="font-medium" data-testid={`text-order-id-${order.id}`}>
                #{order.id}
              </TableCell>
              <TableCell>{order.customerName}</TableCell>
              <TableCell>
                <span className="text-sm text-muted-foreground">
                  {order.services.join(", ")}
                </span>
              </TableCell>
              <TableCell className="font-medium">${order.totalAmount.toFixed(2)}</TableCell>
              <TableCell>
                <StatusBadge status={order.status} type="order" />
              </TableCell>
              <TableCell>
                <StatusBadge status={order.paymentStatus} type="payment" />
              </TableCell>
              <TableCell className="text-muted-foreground">{order.deliveryDate}</TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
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
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onUpdateStatus?.(order.id, "in_progress")}>
                        Mark In Progress
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onUpdateStatus?.(order.id, "ready")}>
                        Mark Ready
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onUpdateStatus?.(order.id, "delivered")}>
                        Mark Delivered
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
