import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Eye, Phone, Mail } from "lucide-react";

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
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-xs font-semibold uppercase tracking-wide">Customer</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide">Contact</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide">Total Orders</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide">Total Spent</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide">Last Visit</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {customers.map((customer) => (
            <TableRow key={customer.id} className="hover-elevate" data-testid={`row-customer-${customer.id}`}>
              <TableCell>
                <div className="flex items-center gap-3">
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
              <TableCell>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-3 w-3" />
                    {customer.phone}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-3 w-3" />
                    {customer.email}
                  </div>
                </div>
              </TableCell>
              <TableCell className="font-medium">{customer.totalOrders}</TableCell>
              <TableCell className="font-medium">${customer.totalSpent.toFixed(2)}</TableCell>
              <TableCell className="text-muted-foreground">{customer.lastVisit}</TableCell>
              <TableCell className="text-right">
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
