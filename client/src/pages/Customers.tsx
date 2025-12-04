import { useState } from "react";
import { CustomersTable, Customer } from "@/components/CustomersTable";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, Plus, Phone, Mail, ShoppingBag, DollarSign, ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

// todo: remove mock functionality
const mockCustomers: Customer[] = [
  {
    id: "1",
    name: "Ahmed Hassan",
    phone: "+966 50 123 4567",
    email: "ahmed@email.com",
    totalOrders: 12,
    totalSpent: 580.00,
    lastVisit: "Dec 3, 2024",
  },
  {
    id: "2",
    name: "Sara Mohammed",
    phone: "+966 55 987 6543",
    email: "sara@email.com",
    totalOrders: 8,
    totalSpent: 425.50,
    lastVisit: "Dec 2, 2024",
  },
  {
    id: "3",
    name: "Omar Ali",
    phone: "+966 54 456 7890",
    email: "omar@email.com",
    totalOrders: 15,
    totalSpent: 890.00,
    lastVisit: "Dec 1, 2024",
  },
  {
    id: "4",
    name: "Fatima Khalid",
    phone: "+966 56 321 0987",
    email: "fatima@email.com",
    totalOrders: 5,
    totalSpent: 215.00,
    lastVisit: "Nov 28, 2024",
  },
  {
    id: "5",
    name: "Layla Ibrahim",
    phone: "+966 57 654 3210",
    email: "layla@email.com",
    totalOrders: 20,
    totalSpent: 1250.00,
    lastVisit: "Dec 3, 2024",
  },
];

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function Customers() {
  const { t, isRTL } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [addCustomerOpen, setAddCustomerOpen] = useState(false);
  const [newCustomer, setNewCustomer] = useState({ name: "", phone: "", email: "" });

  const filteredCustomers = mockCustomers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedCustomer = mockCustomers.find((c) => c.id === selectedCustomerId);

  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  if (selectedCustomer) {
    return (
      <div className="space-y-6">
        <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Button variant="ghost" size="icon" onClick={() => setSelectedCustomerId(null)} data-testid="button-back">
            <BackIcon className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-semibold">{t.customers.customerDetails}</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-1">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <Avatar className="h-20 w-20">
                  <AvatarFallback className="bg-primary/10 text-primary text-2xl font-semibold">
                    {getInitials(selectedCustomer.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="text-xl font-semibold" data-testid="text-customer-name">
                    {selectedCustomer.name}
                  </h2>
                  <p className="text-sm text-muted-foreground">{t.customers.customerSince} Nov 2024</p>
                </div>
                <div className="w-full space-y-3 pt-4 border-t">
                  <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm" dir="ltr">{selectedCustomer.phone}</span>
                  </div>
                  <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm" dir="ltr">{selectedCustomer.email}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className="p-3 rounded-lg bg-primary/10">
                      <ShoppingBag className="h-6 w-6 text-primary" />
                    </div>
                    <div className={isRTL ? 'text-right' : 'text-left'}>
                      <p className="text-sm text-muted-foreground">{t.customers.totalOrders}</p>
                      <p className="text-2xl font-bold">{selectedCustomer.totalOrders}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900">
                      <DollarSign className="h-6 w-6 text-green-600 dark:text-green-400" />
                    </div>
                    <div className={isRTL ? 'text-right' : 'text-left'}>
                      <p className="text-sm text-muted-foreground">{t.customers.totalSpent}</p>
                      <p className="text-2xl font-bold" dir="ltr">${selectedCustomer.totalSpent.toFixed(2)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{t.customers.orderHistory}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className={`flex items-center justify-between py-3 border-b ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className={isRTL ? 'text-right' : 'text-left'}>
                      <p className="font-medium">{t.orders.orderId} <span dir="ltr">#1001</span></p>
                      <p className="text-sm text-muted-foreground">Wash & Fold, Ironing</p>
                    </div>
                    <div className={isRTL ? 'text-left' : 'text-right'}>
                      <p className="font-medium" dir="ltr">$45.00</p>
                      <p className="text-sm text-muted-foreground">Dec 3, 2024</p>
                    </div>
                  </div>
                  <div className={`flex items-center justify-between py-3 border-b ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className={isRTL ? 'text-right' : 'text-left'}>
                      <p className="font-medium">{t.orders.orderId} <span dir="ltr">#998</span></p>
                      <p className="text-sm text-muted-foreground">Dry Clean</p>
                    </div>
                    <div className={isRTL ? 'text-left' : 'text-right'}>
                      <p className="font-medium" dir="ltr">$85.00</p>
                      <p className="text-sm text-muted-foreground">Nov 28, 2024</p>
                    </div>
                  </div>
                  <div className={`flex items-center justify-between py-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className={isRTL ? 'text-right' : 'text-left'}>
                      <p className="font-medium">{t.orders.orderId} <span dir="ltr">#985</span></p>
                      <p className="text-sm text-muted-foreground">Wash & Fold</p>
                    </div>
                    <div className={isRTL ? 'text-left' : 'text-right'}>
                      <p className="font-medium" dir="ltr">$30.00</p>
                      <p className="text-sm text-muted-foreground">Nov 20, 2024</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className={`flex items-center justify-between gap-4 flex-wrap ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className={isRTL ? 'text-right' : 'text-left'}>
          <h1 className="text-2xl font-semibold">{t.customers.title}</h1>
          <p className="text-muted-foreground">{t.customers.subtitle}</p>
        </div>
        <Dialog open={addCustomerOpen} onOpenChange={setAddCustomerOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-customer">
              <Plus className={`h-4 w-4 ${isRTL ? 'ms-2' : 'me-2'}`} />
              {t.customers.addCustomer}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t.customers.newCustomer}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">{t.customers.fullName}</Label>
                <Input
                  id="name"
                  placeholder={t.customers.fullName}
                  value={newCustomer.name}
                  onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                  data-testid="input-customer-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">{t.common.phone}</Label>
                <Input
                  id="phone"
                  placeholder="+966 5X XXX XXXX"
                  value={newCustomer.phone}
                  onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                  data-testid="input-customer-phone"
                  dir="ltr"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{t.common.email}</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="email@example.com"
                  value={newCustomer.email}
                  onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                  data-testid="input-customer-email"
                  dir="ltr"
                />
              </div>
              <div className={`flex justify-end gap-3 pt-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Button variant="outline" onClick={() => setAddCustomerOpen(false)}>
                  {t.common.cancel}
                </Button>
                <Button
                  onClick={() => {
                    console.log("Add customer:", newCustomer);
                    setAddCustomerOpen(false);
                    setNewCustomer({ name: "", phone: "", email: "" });
                  }}
                  data-testid="button-submit-customer"
                >
                  {t.customers.addCustomer}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative max-w-md">
        <Search className={`absolute top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground ${isRTL ? 'right-3' : 'left-3'}`} />
        <Input
          placeholder={t.customers.searchPlaceholder}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={isRTL ? 'pr-10' : 'pl-10'}
          data-testid="input-search-customers"
        />
      </div>

      <CustomersTable
        customers={filteredCustomers}
        onViewCustomer={(id) => setSelectedCustomerId(id)}
      />

      {filteredCustomers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">{t.customers.noCustomersFound}</p>
        </div>
      )}
    </div>
  );
}
