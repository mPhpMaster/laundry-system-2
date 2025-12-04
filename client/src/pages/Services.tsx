import { useState } from "react";
import { ServiceCard, Service } from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Shirt, Sparkles, Wind, Droplets, Scissors, Package } from "lucide-react";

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
          <h1 className="text-2xl font-semibold">Services</h1>
          <p className="text-muted-foreground">Manage your laundry services and pricing.</p>
        </div>
        <Dialog open={addServiceOpen} onOpenChange={setAddServiceOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-service">
              <Plus className="h-4 w-4 mr-2" />
              Add Service
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Service</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="serviceName">Service Name</Label>
                <Input
                  id="serviceName"
                  placeholder="e.g., Premium Wash"
                  value={newService.name}
                  onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                  data-testid="input-service-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="serviceDescription">Description</Label>
                <Input
                  id="serviceDescription"
                  placeholder="Brief description of the service"
                  value={newService.description}
                  onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                  data-testid="input-service-description"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="servicePrice">Base Price ($)</Label>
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
                  <Label htmlFor="serviceTime">Estimated Time</Label>
                  <Input
                    id="serviceTime"
                    placeholder="e.g., 24-48 hours"
                    value={newService.estimatedTime}
                    onChange={(e) => setNewService({ ...newService, estimatedTime: e.target.value })}
                    data-testid="input-service-time"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="serviceActive">Active Service</Label>
                <Switch
                  id="serviceActive"
                  checked={newService.isActive}
                  onCheckedChange={(checked) => setNewService({ ...newService, isActive: checked })}
                  data-testid="switch-service-active"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setAddServiceOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddService} data-testid="button-submit-service">
                  Add Service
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
            <DialogTitle>Edit Service</DialogTitle>
          </DialogHeader>
          {selectedService && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="editName">Service Name</Label>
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
                <Label htmlFor="editDescription">Description</Label>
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
                  <Label htmlFor="editPrice">Base Price ($)</Label>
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
                  <Label htmlFor="editTime">Estimated Time</Label>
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
                <Label htmlFor="editActive">Active Service</Label>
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
                  Cancel
                </Button>
                <Button onClick={handleSaveEdit} data-testid="button-save-service">
                  Save Changes
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
