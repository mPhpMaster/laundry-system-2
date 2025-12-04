import { useState } from "react";
import { ServiceCard, Service } from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Shirt, Sparkles, Wind, Droplets, Scissors, Package } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

// todo: remove mock functionality
const mockServices: Service[] = [
  {
    id: "1",
    name: "Wash & Fold",
    description: "Standard washing and folding service for everyday clothes.",
    basePrice: 15.00,
    estimatedTime: "24-48 hours",
    icon: Shirt,
    isActive: true,
  },
  {
    id: "2",
    name: "Dry Cleaning",
    description: "Professional dry cleaning for delicate and formal wear.",
    basePrice: 25.00,
    estimatedTime: "48-72 hours",
    icon: Sparkles,
    isActive: true,
  },
  {
    id: "3",
    name: "Ironing",
    description: "Expert pressing and ironing for wrinkle-free garments.",
    basePrice: 8.00,
    estimatedTime: "12-24 hours",
    icon: Wind,
    isActive: true,
  },
  {
    id: "4",
    name: "Stain Removal",
    description: "Specialized treatment for stubborn stains.",
    basePrice: 12.00,
    estimatedTime: "24-48 hours",
    icon: Droplets,
    isActive: true,
  },
  {
    id: "5",
    name: "Alterations",
    description: "Basic alterations and repairs for your garments.",
    basePrice: 20.00,
    estimatedTime: "3-5 days",
    icon: Scissors,
    isActive: false,
  },
  {
    id: "6",
    name: "Bulk Laundry",
    description: "Special pricing for large volume laundry needs.",
    basePrice: 50.00,
    estimatedTime: "48-72 hours",
    icon: Package,
    isActive: true,
  },
];

export default function Services() {
  const { t } = useLanguage();
  const [services, setServices] = useState(mockServices);
  const [editServiceOpen, setEditServiceOpen] = useState(false);
  const [addServiceOpen, setAddServiceOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [newService, setNewService] = useState({
    name: "",
    description: "",
    basePrice: "",
    estimatedTime: "",
    isActive: true,
  });

  const handleEditService = (serviceId: string) => {
    const service = services.find((s) => s.id === serviceId);
    if (service) {
      setSelectedService(service);
      setEditServiceOpen(true);
    }
  };

  const handleSaveEdit = () => {
    if (selectedService) {
      setServices((prev) =>
        prev.map((s) => (s.id === selectedService.id ? selectedService : s))
      );
      setEditServiceOpen(false);
      setSelectedService(null);
    }
  };

  const handleAddService = () => {
    const newId = String(services.length + 1);
    const service: Service = {
      id: newId,
      name: newService.name,
      description: newService.description,
      basePrice: parseFloat(newService.basePrice) || 0,
      estimatedTime: newService.estimatedTime,
      icon: Shirt,
      isActive: newService.isActive,
    };
    setServices((prev) => [...prev, service]);
    setAddServiceOpen(false);
    setNewService({
      name: "",
      description: "",
      basePrice: "",
      estimatedTime: "",
      isActive: true,
    });
    console.log("Service added:", service);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold">{t.services.title}</h1>
          <p className="text-muted-foreground">{t.services.subtitle}</p>
        </div>
        <Dialog open={addServiceOpen} onOpenChange={setAddServiceOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-service">
              <Plus className="h-4 w-4 me-2" />
              {t.services.addService}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t.services.newService}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="serviceName">{t.services.serviceName}</Label>
                <Input
                  id="serviceName"
                  placeholder={t.services.serviceName}
                  value={newService.name}
                  onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                  data-testid="input-service-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="serviceDescription">{t.common.description}</Label>
                <Input
                  id="serviceDescription"
                  placeholder={t.common.description}
                  value={newService.description}
                  onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                  data-testid="input-service-description"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="servicePrice">{t.services.basePrice} ($)</Label>
                  <Input
                    id="servicePrice"
                    type="number"
                    placeholder="0.00"
                    value={newService.basePrice}
                    onChange={(e) => setNewService({ ...newService, basePrice: e.target.value })}
                    data-testid="input-service-price"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="serviceTime">{t.services.estimatedTime}</Label>
                  <Input
                    id="serviceTime"
                    placeholder={t.services.estimatedTime}
                    value={newService.estimatedTime}
                    onChange={(e) => setNewService({ ...newService, estimatedTime: e.target.value })}
                    data-testid="input-service-time"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="serviceActive">{t.services.activeService}</Label>
                <Switch
                  id="serviceActive"
                  checked={newService.isActive}
                  onCheckedChange={(checked) => setNewService({ ...newService, isActive: checked })}
                  data-testid="switch-service-active"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setAddServiceOpen(false)}>
                  {t.common.cancel}
                </Button>
                <Button onClick={handleAddService} data-testid="button-submit-service">
                  {t.services.addService}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onEdit={handleEditService}
          />
        ))}
      </div>

      <Dialog open={editServiceOpen} onOpenChange={setEditServiceOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.services.editService}</DialogTitle>
          </DialogHeader>
          {selectedService && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="editName">{t.services.serviceName}</Label>
                <Input
                  id="editName"
                  value={selectedService.name}
                  onChange={(e) =>
                    setSelectedService({ ...selectedService, name: e.target.value })
                  }
                  data-testid="input-edit-service-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editDescription">{t.common.description}</Label>
                <Input
                  id="editDescription"
                  value={selectedService.description}
                  onChange={(e) =>
                    setSelectedService({ ...selectedService, description: e.target.value })
                  }
                  data-testid="input-edit-service-description"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editPrice">{t.services.basePrice} ($)</Label>
                  <Input
                    id="editPrice"
                    type="number"
                    value={selectedService.basePrice}
                    onChange={(e) =>
                      setSelectedService({
                        ...selectedService,
                        basePrice: parseFloat(e.target.value) || 0,
                      })
                    }
                    data-testid="input-edit-service-price"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editTime">{t.services.estimatedTime}</Label>
                  <Input
                    id="editTime"
                    value={selectedService.estimatedTime}
                    onChange={(e) =>
                      setSelectedService({ ...selectedService, estimatedTime: e.target.value })
                    }
                    data-testid="input-edit-service-time"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="editActive">{t.services.activeService}</Label>
                <Switch
                  id="editActive"
                  checked={selectedService.isActive}
                  onCheckedChange={(checked) =>
                    setSelectedService({ ...selectedService, isActive: checked })
                  }
                  data-testid="switch-edit-service-active"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setEditServiceOpen(false)}>
                  {t.common.cancel}
                </Button>
                <Button onClick={handleSaveEdit} data-testid="button-save-service">
                  {t.common.save}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
