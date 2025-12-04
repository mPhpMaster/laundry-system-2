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

const roleConfig: Record<StaffRole, { label: string; className: string }> = {
  admin: {
    label: "Admin",
    className: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  },
  manager: {
    label: "Manager",
    className: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  },
  staff: {
    label: "Staff",
    className: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
  },
};

export function StaffTable({ staff, onEdit, onDeactivate }: StaffTableProps) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-xs font-semibold uppercase tracking-wide">Staff Member</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide">Role</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide">Status</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide">Active Orders</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide">Completed Today</TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {staff.map((member) => (
            <TableRow key={member.id} className="hover-elevate" data-testid={`row-staff-${member.id}`}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-primary font-medium">
                        {getInitials(member.name)}
                      </AvatarFallback>
                    </Avatar>
                    <span
                      className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background ${
                        member.isOnline ? "bg-status-online" : "bg-status-offline"
                      }`}
                    />
                  </div>
                  <div>
                    <p className="font-medium" data-testid={`text-staff-name-${member.id}`}>
                      {member.name}
                    </p>
                    <p className="text-sm text-muted-foreground">{member.email}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="secondary" className={roleConfig[member.role].className}>
                  {roleConfig[member.role].label}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant="secondary" className={member.isOnline 
                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                  : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                }>
                  {member.isOnline ? "Online" : "Offline"}
                </Badge>
              </TableCell>
              <TableCell className="font-medium">{member.activeOrders}</TableCell>
              <TableCell className="font-medium">{member.completedToday}</TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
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
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onEdit?.(member.id)}>
                        Edit Details
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onDeactivate?.(member.id)}>
                        Deactivate Account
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
