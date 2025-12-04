import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Clock, LucideIcon } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export interface Service {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  estimatedTime: string;
  icon: LucideIcon;
  isActive: boolean;
}

interface ServiceCardProps {
  service: Service;
  onEdit?: (serviceId: string) => void;
}

export function ServiceCard({ service, onEdit }: ServiceCardProps) {
  const { t } = useLanguage();
  const Icon = service.icon;
  
  return (
    <Card className="hover-elevate" data-testid={`card-service-${service.id}`}>
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 pb-2">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-lg font-medium" data-testid={`text-service-name-${service.id}`}>
              {service.name}
            </CardTitle>
          </div>
        </div>
        <Badge
          variant={service.isActive ? "default" : "secondary"}
          className={service.isActive 
            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" 
            : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
          }
        >
          {service.isActive ? t.common.active : t.common.inactive}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{service.description}</p>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-2xl font-bold" data-testid={`text-service-price-${service.id}`}>
              ${service.basePrice.toFixed(2)}
            </p>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>{service.estimatedTime}</span>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit?.(service.id)}
            data-testid={`button-edit-service-${service.id}`}
          >
            <Pencil className="h-4 w-4 me-2" />
            {t.common.edit}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
