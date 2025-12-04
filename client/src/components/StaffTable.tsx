import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Pencil, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/lib/i18n";

export type StaffRole = "admin" | "manager" | "staff";

export interface Staff {
  id: string;
  name: string;
  email: string;
  role: StaffRole;
  activeOrders: number;
  completedToday: number;
  isOnline: boolean;
}

interface StaffTableProps {
  staff: Staff[];
  onEdit?: (staffId: string) => void;
  onDeactivate?: (staffId: string) => void;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

const roleStyles: Record<StaffRole, string> = {
  admin: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  manager: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  staff: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
};

export function StaffTable({ staff, onEdit, onDeactivate }: StaffTableProps) {
  const { t, isRTL } = useLanguage();
  
  const getRoleLabel = (role: StaffRole) => {
    const labels: Record<StaffRole, string> = {
      admin: t.roles.admin,
      manager: t.roles.manager,
      staff: t.roles.staff,
    };
    return labels[role];
  };

  return (
    <div className="rounded-md border" dir={isRTL ? "rtl" : "ltr"}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-right' : 'text-left'}`}>{t.nav.staff}</TableHead>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-right' : 'text-left'}`}>{t.staff.role}</TableHead>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-right' : 'text-left'}`}>{t.common.status}</TableHead>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-right' : 'text-left'}`}>{t.staff.activeOrders}</TableHead>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-right' : 'text-left'}`}>{t.staff.completedToday}</TableHead>
            <TableHead className={`text-xs font-semibold uppercase tracking-wide ${isRTL ? 'text-left' : 'text-right'}`}>{t.common.actions}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {staff.map((member) => (
            <TableRow key={member.id} className="hover-elevate" data-testid={`row-staff-${member.id}`}>
              <TableCell className={isRTL ? 'text-right' : 'text-left'}>
                <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-primary font-medium">
                        {getInitials(member.name)}
                      </AvatarFallback>
                    </Avatar>
                    <span
                      className={`absolute bottom-0 ${isRTL ? 'left-0' : 'right-0'} h-3 w-3 rounded-full border-2 border-background ${
                        member.isOnline ? "bg-green-500" : "bg-gray-400"
                      }`}
                    />
                  </div>
                  <div className={isRTL ? 'text-right' : 'text-left'}>
                    <p className="font-medium" data-testid={`text-staff-name-${member.id}`}>
                      {member.name}
                    </p>
                    <p className="text-sm text-muted-foreground" dir="ltr">{member.email}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell className={isRTL ? 'text-right' : 'text-left'}>
                <Badge variant="secondary" className={roleStyles[member.role]}>
                  {getRoleLabel(member.role)}
                </Badge>
              </TableCell>
              <TableCell className={isRTL ? 'text-right' : 'text-left'}>
                <Badge variant="secondary" className={member.isOnline 
                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                  : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                }>
                  {member.isOnline ? t.common.online : t.common.offline}
                </Badge>
              </TableCell>
              <TableCell className={`font-medium ${isRTL ? 'text-right' : 'text-left'}`}>{member.activeOrders}</TableCell>
              <TableCell className={`font-medium ${isRTL ? 'text-right' : 'text-left'}`}>{member.completedToday}</TableCell>
              <TableCell className={isRTL ? 'text-left' : 'text-right'}>
                <div className={`flex items-center gap-1 ${isRTL ? 'justify-start flex-row-reverse' : 'justify-end'}`}>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit?.(member.id)}
                    data-testid={`button-edit-staff-${member.id}`}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" data-testid={`button-staff-menu-${member.id}`}>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align={isRTL ? "start" : "end"}>
                      <DropdownMenuItem onClick={() => onEdit?.(member.id)}>
                        {t.staff.editStaff}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onDeactivate?.(member.id)}>
                        {t.staff.deactivate}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
