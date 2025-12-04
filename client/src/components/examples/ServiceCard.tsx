import { ServiceCard, Service } from "../ServiceCard";
import { Shirt, Sparkles, Wind, Droplets } from "lucide-react";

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
    isActive: false,
  },
];

export default function ServiceCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {mockServices.map((service) => (
        <ServiceCard
          key={service.id}
          service={service}
          onEdit={(id) => console.log("Edit service:", id)}
        />
      ))}
    </div>
  );
}
