import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge, OrderStatus, PaymentStatus } from "./StatusBadge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Phone, Mail, Calendar, Clock, DollarSign, ArrowLeft, Printer, CheckCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

interface OrderDetailProps {
  order: {
    id: string;
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    services: { name: string; price: number; quantity: number }[];
    status: OrderStatus;
    paymentStatus: PaymentStatus;
    pickupDate: string;
    deliveryDate: string;
    createdAt: string;
    notes?: string;
  };
  onBack?: () => void;
  onUpdateStatus?: (status: OrderStatus) => void;
  onPrintInvoice?: () => void;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function OrderDetail({ order, onBack, onUpdateStatus, onPrintInvoice }: OrderDetailProps) {
  const { t, isRTL } = useLanguage();
  const totalAmount = order.services.reduce((sum, s) => sum + s.price * s.quantity, 0);

  const statusSteps: { status: OrderStatus; label: string }[] = [
    { status: "received", label: t.orderStatus.received },
    { status: "in_progress", label: t.orderStatus.inProgress },
    { status: "ready", label: t.orderStatus.ready },
    { status: "delivered", label: t.orderStatus.delivered },
  ];

  const currentStatusIndex = statusSteps.findIndex((s) => s.status === order.status);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} data-testid="button-back">
            <ArrowLeft className={`h-5 w-5 ${isRTL ? 'rotate-180' : ''}`} />
          </Button>
          <div>
            <h1 className="text-2xl font-semibold" data-testid="text-order-id">{t.orders.orderId} #{order.id}</h1>
            <p className="text-sm text-muted-foreground">{order.createdAt}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={onPrintInvoice} data-testid="button-print-invoice">
            <Printer className="h-4 w-4 me-2" />
            {t.orders.printInvoice}
          </Button>
          {order.status !== "delivered" && (
            <Button
              onClick={() => {
                const nextStatus = statusSteps[currentStatusIndex + 1]?.status;
                if (nextStatus) onUpdateStatus?.(nextStatus);
              }}
              data-testid="button-next-status"
            >
              <CheckCircle className="h-4 w-4 me-2" />
              {t.orders.markAs} {statusSteps[currentStatusIndex + 1]?.label || ""}
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t.common.status}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                {statusSteps.map((step, index) => (
                  <div key={step.status} className="flex items-center">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          index <= currentStatusIndex
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {index < currentStatusIndex ? (
                          <CheckCircle className="h-5 w-5" />
                        ) : (
                          <span className="text-sm font-medium">{index + 1}</span>
                        )}
                      </div>
                      <span className={`text-xs mt-2 ${index <= currentStatusIndex ? "font-medium" : "text-muted-foreground"}`}>
                        {step.label}
                      </span>
                    </div>
                    {index < statusSteps.length - 1 && (
                      <div
                        className={`h-1 w-16 mx-2 ${
                          index < currentStatusIndex ? "bg-primary" : "bg-muted"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0">
              <CardTitle className="text-lg">{t.orders.services}</CardTitle>
              <StatusBadge status={order.paymentStatus} type="payment" />
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.services.map((service, index) => (
                  <div key={index} className="flex items-center justify-between py-3 border-b last:border-0">
                    <div>
                      <p className="font-medium">{service.name}</p>
                      <p className="text-sm text-muted-foreground">{t.common.quantity}: {service.quantity}</p>
                    </div>
                    <p className="font-medium">${(service.price * service.quantity).toFixed(2)}</p>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-4 border-t">
                  <p className="text-lg font-semibold">{t.common.total}</p>
                  <p className="text-lg font-bold" data-testid="text-order-total">${totalAmount.toFixed(2)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {order.notes && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{t.common.notes}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{order.notes}</p>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t.orders.customer}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary/10 text-primary font-medium">
                    {getInitials(order.customerName)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium" data-testid="text-customer-name">{order.customerName}</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{order.customerPhone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{order.customerEmail}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t.orders.schedule}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-muted">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t.orders.pickupDate}</p>
                  <p className="font-medium">{order.pickupDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-muted">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t.orders.deliveryDate}</p>
                  <p className="font-medium">{order.deliveryDate}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t.orders.paymentStatus}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-muted">
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t.common.amount}</p>
                  <p className="font-medium">${totalAmount.toFixed(2)}</p>
                </div>
              </div>
              <StatusBadge status={order.paymentStatus} type="payment" />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
