import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Eye, Phone, Mail } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  totalOrders: number;
  totalSpent: number;
  lastVisit: string;
}

interface CustomersTableProps {
  customers: Customer[];
  onViewCustomer?: (customerId: string) => void;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function CustomersTable({ customers, onViewCustomer }: CustomersTableProps) {
  const { t, isRTL } = useLanguage();
  
  return (
    <div className="rounded-md border" dir={isRTL ? "rtl" : "ltr"}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-right' : 'text-left'}`}>{t.orders.customer}</TableHead>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-right' : 'text-left'}`}>{t.common.phone}</TableHead>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-right' : 'text-left'}`}>{t.customers.totalOrders}</TableHead>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-right' : 'text-left'}`}>{t.customers.totalSpent}</TableHead>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-right' : 'text-left'}`}>{t.customers.lastVisit}</TableHead>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-left' : 'text-right'}`}>{t.common.actions}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {customers.map((customer) => (
            <TableRow key={customer.id} className="hover-elevate" data-testid={`row-customer-${customer.id}`}>
              <TableCell className={isRTL ? 'text-right' : 'text-left'}>
                <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary/10 text-primary font-medium">
                      {getInitials(customer.name)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-medium" data-testid={`text-customer-name-${customer.id}`}>
                    {customer.name}
                  </span>
                </div>
              </TableCell>
              <TableCell className={isRTL ? 'text-right' : 'text-left'}>
                <div className="space-y-1">
                  <div className={`flex items-center gap-2 text-sm text-muted-foreground ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Phone className="h-3 w-3" />
                    <span dir="ltr">{customer.phone}</span>
                  </div>
                  <div className={`flex items-center gap-2 text-sm text-muted-foreground ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Mail className="h-3 w-3" />
                    <span dir="ltr">{customer.email}</span>
                  </div>
                </div>
              </TableCell>
              <TableCell className={`font-medium ${isRTL ? 'text-right' : 'text-left'}`}>{customer.totalOrders}</TableCell>
              <TableCell className={`font-medium ${isRTL ? 'text-right' : 'text-left'}`} dir="ltr">${customer.totalSpent.toFixed(2)}</TableCell>
              <TableCell className={`text-muted-foreground ${isRTL ? 'text-right' : 'text-left'}`}>{customer.lastVisit}</TableCell>
              <TableCell className={isRTL ? 'text-left' : 'text-right'}>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onViewCustomer?.(customer.id)}
                  data-testid={`button-view-customer-${customer.id}`}
                >
                  <Eye className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
