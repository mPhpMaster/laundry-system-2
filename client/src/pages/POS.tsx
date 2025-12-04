import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/lib/i18n";
import {
  Search,
  User,
  Plus,
  Minus,
  Trash2,
  CreditCard,
  Banknote,
  Printer,
  RotateCcw,
  ShoppingCart,
  Sparkles,
  WashingMachine,
  Shirt,
  Zap,
  Droplets,
  BedDouble,
  Layers,
  Briefcase,
  type LucideIcon,
} from "lucide-react";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface Customer {
  id: string;
  name: string;
  phone: string;
}

interface Service {
  id: string;
  name: string;
  price: number;
  icon: LucideIcon;
}

// todo: remove mock functionality
const mockServices: Service[] = [
  { id: "wash-fold", name: "Wash & Fold", price: 15, icon: WashingMachine },
  { id: "dry-clean", name: "Dry Cleaning", price: 25, icon: Shirt },
  { id: "ironing", name: "Ironing", price: 8, icon: Layers },
  { id: "stain-removal", name: "Stain Removal", price: 12, icon: Droplets },
  { id: "express-wash", name: "Express Wash", price: 20, icon: Zap },
  { id: "bedding", name: "Bedding & Linens", price: 30, icon: BedDouble },
  { id: "curtains", name: "Curtains", price: 35, icon: Layers },
  { id: "leather", name: "Leather Care", price: 40, icon: Briefcase },
];

const mockCustomers: Customer[] = [
  { id: "1", name: "Ahmed Hassan", phone: "+966 50 123 4567" },
  { id: "2", name: "Sara Mohammed", phone: "+966 55 987 6543" },
  { id: "3", name: "Omar Ali", phone: "+966 54 456 7890" },
];

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function POS() {
  const { t, isRTL } = useLanguage();
  const { toast } = useToast();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerSearch, setCustomerSearch] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card">("cash");
  const [showCustomerSearch, setShowCustomerSearch] = useState(false);

  const addToCart = (service: typeof mockServices[0]) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === service.id);
      if (existing) {
        return prev.map((item) =>
          item.id === service.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { id: service.id, name: service.name, price: service.price, quantity: 1 }];
    });
    toast({
      title: t.pos.itemAdded,
      description: service.name,
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
    setSelectedCustomer(null);
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.15;
  const total = subtotal + tax;

  const handleCompleteOrder = () => {
    if (cart.length === 0) return;
    
    toast({
      title: t.pos.orderCompleted,
      description: `${t.common.total}: $${total.toFixed(2)}`,
    });
    
    clearCart();
  };

  const filteredCustomers = mockCustomers.filter(
    (c) =>
      c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
      c.phone.includes(customerSearch)
  );

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col">
      <div className={`flex items-center justify-between gap-4 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className={isRTL ? 'text-right' : 'text-left'}>
          <h1 className="text-2xl font-semibold">{t.pos.title}</h1>
          <p className="text-muted-foreground">{t.pos.subtitle}</p>
        </div>
        <Button variant="outline" onClick={clearCart} data-testid="button-new-sale">
          <RotateCcw className={`h-4 w-4 ${isRTL ? 'ms-2' : 'me-2'}`} />
          {t.pos.newSale}
        </Button>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
        <div className="lg:col-span-2 flex flex-col min-h-0">
          <Card className="flex-1 flex flex-col min-h-0">
            <CardHeader className="pb-3">
              <div className={`flex items-center justify-between gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <CardTitle className="text-lg">{t.pos.addItems}</CardTitle>
                <Badge variant="outline">{mockServices.length} {t.orders.services}</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {mockServices.map((service) => {
                  const ServiceIcon = service.icon;
                  return (
                    <button
                      key={service.id}
                      onClick={() => addToCart(service)}
                      className={`p-4 rounded-lg border bg-card hover-elevate active-elevate-2 transition-all text-center ${isRTL ? 'text-right' : 'text-left'}`}
                      data-testid={`button-service-${service.id}`}
                    >
                      <div className="mb-2 flex justify-center">
                        <ServiceIcon className="h-8 w-8 text-primary" />
                      </div>
                      <p className="font-medium text-sm mb-1">{service.name}</p>
                      <p className="text-primary font-bold" dir="ltr">${service.price}</p>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col min-h-0 space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <div className={`flex items-center justify-between gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <CardTitle className="text-lg flex items-center gap-2">
                  <User className="h-4 w-4" />
                  {t.orders.customer}
                </CardTitle>
                {selectedCustomer && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedCustomer(null)}
                    data-testid="button-edit-customer"
                  >
                    {t.common.edit}
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {selectedCustomer ? (
                <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {getInitials(selectedCustomer.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className={isRTL ? 'text-right' : 'text-left'}>
                    <p className="font-medium">{selectedCustomer.name}</p>
                    <p className="text-sm text-muted-foreground" dir="ltr">{selectedCustomer.phone}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="relative">
                    <Search className={`absolute top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground ${isRTL ? 'right-3' : 'left-3'}`} />
                    <Input
                      placeholder={t.pos.searchCustomer}
                      value={customerSearch}
                      onChange={(e) => {
                        setCustomerSearch(e.target.value);
                        setShowCustomerSearch(true);
                      }}
                      onFocus={() => setShowCustomerSearch(true)}
                      className={isRTL ? 'pr-10' : 'pl-10'}
                      data-testid="input-customer-search"
                    />
                  </div>
                  {showCustomerSearch && customerSearch && (
                    <div className="border rounded-lg overflow-hidden">
                      {filteredCustomers.map((customer) => (
                        <button
                          key={customer.id}
                          onClick={() => {
                            setSelectedCustomer(customer);
                            setCustomerSearch("");
                            setShowCustomerSearch(false);
                          }}
                          className={`w-full p-3 hover-elevate flex items-center gap-3 border-b last:border-0 ${isRTL ? 'flex-row-reverse text-right' : 'text-left'}`}
                          data-testid={`button-select-customer-${customer.id}`}
                        >
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-muted text-xs">
                              {getInitials(customer.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-sm">{customer.name}</p>
                            <p className="text-xs text-muted-foreground" dir="ltr">{customer.phone}</p>
                          </div>
                        </button>
                      ))}
                      {filteredCustomers.length === 0 && (
                        <p className={`p-3 text-sm text-muted-foreground ${isRTL ? 'text-right' : 'text-left'}`}>
                          {t.common.noResults}
                        </p>
                      )}
                    </div>
                  )}
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setSelectedCustomer({ id: "walk-in", name: t.pos.walkInCustomer, phone: "" });
                      setShowCustomerSearch(false);
                    }}
                    data-testid="button-walk-in"
                  >
                    <User className={`h-4 w-4 ${isRTL ? 'ms-2' : 'me-2'}`} />
                    {t.pos.walkInCustomer}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="flex-1 flex flex-col min-h-0">
            <CardHeader className="pb-3">
              <div className={`flex items-center justify-between gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <CardTitle className="text-lg flex items-center gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  {t.pos.orderSummary}
                </CardTitle>
                {cart.length > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearCart} data-testid="button-clear-cart">
                    {t.pos.clearCart}
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col min-h-0">
              {cart.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center text-muted-foreground py-8">
                  <Sparkles className="h-12 w-12 mb-4 opacity-50" />
                  <p className="font-medium">{t.pos.noItemsInCart}</p>
                  <p className="text-sm">{t.pos.addItemsToStart}</p>
                </div>
              ) : (
                <>
                  <ScrollArea className="flex-1 -mx-4 px-4">
                    <div className="space-y-3">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className={`flex items-center justify-between gap-3 py-2 ${isRTL ? 'flex-row-reverse' : ''}`}
                        >
                          <div className={`flex-1 min-w-0 ${isRTL ? 'text-right' : 'text-left'}`}>
                            <p className="font-medium text-sm truncate">{item.name}</p>
                            <p className="text-sm text-muted-foreground" dir="ltr">
                              ${item.price} × {item.quantity}
                            </p>
                          </div>
                          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-7 w-7"
                              onClick={() => updateQuantity(item.id, -1)}
                              data-testid={`button-decrease-${item.id}`}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-6 text-center font-medium">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-7 w-7"
                              onClick={() => updateQuantity(item.id, 1)}
                              data-testid={`button-increase-${item.id}`}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 text-destructive"
                              onClick={() => removeFromCart(item.id)}
                              data-testid={`button-remove-${item.id}`}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                          <p className="font-medium w-16 text-end" dir="ltr">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>

                  <Separator className="my-4" />

                  <div className="space-y-2 text-sm">
                    <div className={`flex justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span className="text-muted-foreground">{t.pos.subtotal}</span>
                      <span dir="ltr">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className={`flex justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span className="text-muted-foreground">{t.pos.tax}</span>
                      <span dir="ltr">${tax.toFixed(2)}</span>
                    </div>
                    <Separator />
                    <div className={`flex justify-between text-lg font-bold ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span>{t.pos.grandTotal}</span>
                      <span dir="ltr" data-testid="text-grand-total">${total.toFixed(2)}</span>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {cart.length > 0 && (
            <Card>
              <CardContent className="pt-4">
                <div className="space-y-4">
                  <div>
                    <p className={`text-sm font-medium mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                      {t.pos.paymentMethod}
                    </p>
                    <div className={`grid grid-cols-2 gap-2`}>
                      <Button
                        variant={paymentMethod === "cash" ? "default" : "outline"}
                        onClick={() => setPaymentMethod("cash")}
                        className="h-12"
                        data-testid="button-payment-cash"
                      >
                        <Banknote className={`h-4 w-4 ${isRTL ? 'ms-2' : 'me-2'}`} />
                        {t.pos.cash}
                      </Button>
                      <Button
                        variant={paymentMethod === "card" ? "default" : "outline"}
                        onClick={() => setPaymentMethod("card")}
                        className="h-12"
                        data-testid="button-payment-card"
                      >
                        <CreditCard className={`h-4 w-4 ${isRTL ? 'ms-2' : 'me-2'}`} />
                        {t.pos.card}
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant="outline"
                      onClick={() => console.log("Print receipt")}
                      data-testid="button-print-receipt"
                    >
                      <Printer className={`h-4 w-4 ${isRTL ? 'ms-2' : 'me-2'}`} />
                      {t.pos.printReceipt}
                    </Button>
                    <Button
                      onClick={handleCompleteOrder}
                      disabled={cart.length === 0}
                      data-testid="button-complete-order"
                    >
                      {t.pos.completeOrder}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
