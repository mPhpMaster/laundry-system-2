import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge, OrderStatus } from "./StatusBadge";
import { Clock } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

interface Activity {
  id: string;
  orderId: string;
  customerName: string;
  action: string;
  status: OrderStatus;
  timestamp: string;
}

interface RecentActivityProps {
  activities: Activity[];
  onViewOrder?: (orderId: string) => void;
}

export function RecentActivity({ activities, onViewOrder }: RecentActivityProps) {
  const { t } = useLanguage();
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{t.dashboard.recentActivity}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-4 p-3 rounded-lg hover-elevate cursor-pointer"
              onClick={() => onViewOrder?.(activity.orderId)}
              data-testid={`activity-${activity.id}`}
            >
              <div className="p-2 rounded-full bg-muted">
                <Clock className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium">{t.orders.orderId} #{activity.orderId}</span>
                  <StatusBadge status={activity.status} type="order" />
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {activity.customerName} - {activity.action}
                </p>
                <p className="text-xs text-muted-foreground mt-1">{activity.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
