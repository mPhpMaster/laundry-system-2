import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

interface CreateOrderDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onSubmit?: (data: OrderFormData) => void;
}

interface OrderFormData {
  customerId: string;
  customerName: string;
  phone: string;
  services: string[];
  pickupDate: string;
  deliveryDate: string;
  notes: string;
}

const availableServices = [
  { id: "wash-fold", name: "Wash & Fold", price: 15 },
  { id: "dry-clean", name: "Dry Cleaning", price: 25 },
  { id: "ironing", name: "Ironing", price: 8 },
  { id: "stain-removal", name: "Stain Removal", price: 12 },
];

// todo: remove mock functionality
const mockCustomers = [
  { id: "1", name: "Ahmed Hassan" },
  { id: "2", name: "Sara Mohammed" },
  { id: "3", name: "Omar Ali" },
  { id: "new", name: "New Customer" },
];

export function CreateOrderDialog({ open, onOpenChange, onSubmit }: CreateOrderDialogProps) {
  const { t, isRTL } = useLanguage();
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [isNewCustomer, setIsNewCustomer] = useState(false);
  const [newCustomerName, setNewCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [notes, setNotes] = useState("");

  const handleCustomerChange = (value: string) => {
    setSelectedCustomer(value);
    setIsNewCustomer(value === "new");
  };

  const handleServiceToggle = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((s) => s !== serviceId)
        : [...prev, serviceId]
    );
  };

  const calculateTotal = () => {
    return selectedServices.reduce((total, serviceId) => {
      const service = availableServices.find((s) => s.id === serviceId);
      return total + (service?.price || 0);
    }, 0);
  };

  const handleSubmit = () => {
    const data: OrderFormData = {
      customerId: isNewCustomer ? "new" : selectedCustomer,
      customerName: isNewCustomer ? newCustomerName : mockCustomers.find((c) => c.id === selectedCustomer)?.name || "",
      phone,
      services: selectedServices,
      pickupDate,
      deliveryDate,
      notes,
    };
    onSubmit?.(data);
    console.log("Order submitted:", data);
    onOpenChange?.(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button data-testid="button-create-order">
          <Plus className={`h-4 w-4 ${isRTL ? 'ms-2' : 'me-2'}`} />
          {t.orders.newOrder}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t.orders.createOrder}</DialogTitle>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="space-y-4">
            <h3 className={`text-sm font-semibold ${isRTL ? 'text-right' : 'text-left'}`}>{t.orders.customerInfo}</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="customer">{t.orders.selectCustomer}</Label>
                <Select value={selectedCustomer} onValueChange={handleCustomerChange}>
                  <SelectTrigger id="customer" data-testid="select-customer">
                    <SelectValue placeholder={t.orders.selectCustomer} />
                  </SelectTrigger>
                  <SelectContent>
                    {mockCustomers.map((customer) => (
                      <SelectItem key={customer.id} value={customer.id}>
                        {customer.id === "new" ? t.customers.newCustomer : customer.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">{t.common.phone}</Label>
                <Input
                  id="phone"
                  placeholder="+966 5X XXX XXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  data-testid="input-phone"
                  dir="ltr"
                />
              </div>
            </div>
            {isNewCustomer && (
              <div className="space-y-2">
                <Label htmlFor="newCustomerName">{t.customers.fullName}</Label>
                <Input
                  id="newCustomerName"
                  placeholder={t.customers.fullName}
                  value={newCustomerName}
                  onChange={(e) => setNewCustomerName(e.target.value)}
                  data-testid="input-new-customer-name"
                />
              </div>
            )}
          </div>

          <div className="space-y-4">
            <h3 className={`text-sm font-semibold ${isRTL ? 'text-right' : 'text-left'}`}>{t.orders.selectServices}</h3>
            <div className="grid grid-cols-2 gap-3">
              {availableServices.map((service) => (
                <div
                  key={service.id}
                  className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer hover-elevate ${
                    selectedServices.includes(service.id) ? "border-primary bg-primary/5" : ""
                  } ${isRTL ? 'flex-row-reverse' : ''}`}
                  onClick={() => handleServiceToggle(service.id)}
                  data-testid={`checkbox-service-${service.id}`}
                >
                  <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Checkbox
                      checked={selectedServices.includes(service.id)}
                      onCheckedChange={() => handleServiceToggle(service.id)}
                    />
                    <span className="font-medium">{service.name}</span>
                  </div>
                  <span className="text-muted-foreground" dir="ltr">${service.price}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className={`text-sm font-semibold ${isRTL ? 'text-right' : 'text-left'}`}>{t.orders.schedule}</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="pickupDate">{t.orders.pickupDate}</Label>
                <Input
                  id="pickupDate"
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  data-testid="input-pickup-date"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="deliveryDate">{t.orders.deliveryDate}</Label>
                <Input
                  id="deliveryDate"
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  data-testid="input-delivery-date"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">{t.common.notes} ({t.common.description})</Label>
            <Input
              id="notes"
              placeholder={t.common.notes}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              data-testid="input-notes"
            />
          </div>

          <div className={`flex items-center justify-between pt-4 border-t ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className={isRTL ? 'text-right' : 'text-left'}>
              <p className="text-sm text-muted-foreground">{t.orders.estimatedTotal}</p>
              <p className="text-2xl font-bold" data-testid="text-order-total" dir="ltr">
                ${calculateTotal().toFixed(2)}
              </p>
            </div>
            <div className={`flex gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Button variant="outline" onClick={() => onOpenChange?.(false)} data-testid="button-cancel-order">
                {t.common.cancel}
              </Button>
              <Button onClick={handleSubmit} disabled={selectedServices.length === 0} data-testid="button-submit-order">
                {t.orders.createOrder}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
