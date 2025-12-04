import { useState } from "react";
import { StaffTable, Staff, StaffRole } from "@/components/StaffTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, UserPlus } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

// todo: remove mock functionality
const mockStaff: Staff[] = [
  {
    id: "1",
    name: "Mohammed Ahmed",
    email: "mohammed@laundrypro.com",
    role: "admin",
    activeOrders: 0,
    completedToday: 0,
    isOnline: true,
  },
  {
    id: "2",
    name: "Layla Ibrahim",
    email: "layla@laundrypro.com",
    role: "manager",
    activeOrders: 5,
    completedToday: 12,
    isOnline: true,
  },
  {
    id: "3",
    name: "Khalid Omar",
    email: "khalid@laundrypro.com",
    role: "staff",
    activeOrders: 8,
    completedToday: 15,
    isOnline: true,
  },
  {
    id: "4",
    name: "Noor Salem",
    email: "noor@laundrypro.com",
    role: "staff",
    activeOrders: 3,
    completedToday: 8,
    isOnline: false,
  },
  {
    id: "5",
    name: "Yasmin Farouk",
    email: "yasmin@laundrypro.com",
    role: "staff",
    activeOrders: 6,
    completedToday: 10,
    isOnline: true,
  },
];

export default function StaffPage() {
  const { t } = useLanguage();
  const [staff, setStaff] = useState(mockStaff);
  const [searchQuery, setSearchQuery] = useState("");
  const [addStaffOpen, setAddStaffOpen] = useState(false);
  const [editStaffOpen, setEditStaffOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [newStaff, setNewStaff] = useState({
    name: "",
    email: "",
    role: "staff" as StaffRole,
  });

  const filteredStaff = staff.filter(
    (member) =>
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEditStaff = (staffId: string) => {
    const member = staff.find((s) => s.id === staffId);
    if (member) {
      setSelectedStaff(member);
      setEditStaffOpen(true);
    }
  };

  const handleSaveEdit = () => {
    if (selectedStaff) {
      setStaff((prev) =>
        prev.map((s) => (s.id === selectedStaff.id ? selectedStaff : s))
      );
      setEditStaffOpen(false);
      setSelectedStaff(null);
    }
  };

  const handleAddStaff = () => {
    const newId = String(staff.length + 1);
    const member: Staff = {
      id: newId,
      name: newStaff.name,
      email: newStaff.email,
      role: newStaff.role,
      activeOrders: 0,
      completedToday: 0,
      isOnline: false,
    };
    setStaff((prev) => [...prev, member]);
    setAddStaffOpen(false);
    setNewStaff({ name: "", email: "", role: "staff" });
    console.log("Staff added:", member);
  };

  const handleDeactivate = (staffId: string) => {
    console.log("Deactivate staff:", staffId);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold">{t.staff.title}</h1>
          <p className="text-muted-foreground">{t.staff.subtitle}</p>
        </div>
        <Dialog open={addStaffOpen} onOpenChange={setAddStaffOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-staff">
              <UserPlus className="h-4 w-4 me-2" />
              {t.staff.addStaff}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t.staff.newStaff}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="staffName">{t.customers.fullName}</Label>
                <Input
                  id="staffName"
                  placeholder={t.customers.fullName}
                  value={newStaff.name}
                  onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
                  data-testid="input-staff-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="staffEmail">{t.common.email}</Label>
                <Input
                  id="staffEmail"
                  type="email"
                  placeholder="email@laundrypro.com"
                  value={newStaff.email}
                  onChange={(e) => setNewStaff({ ...newStaff, email: e.target.value })}
                  data-testid="input-staff-email"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="staffRole">{t.staff.role}</Label>
                <Select
                  value={newStaff.role}
                  onValueChange={(value: StaffRole) => setNewStaff({ ...newStaff, role: value })}
                >
                  <SelectTrigger id="staffRole" data-testid="select-staff-role">
                    <SelectValue placeholder={t.staff.role} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">{t.roles.admin}</SelectItem>
                    <SelectItem value="manager">{t.roles.manager}</SelectItem>
                    <SelectItem value="staff">{t.roles.staff}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setAddStaffOpen(false)}>
                  {t.common.cancel}
                </Button>
                <Button onClick={handleAddStaff} data-testid="button-submit-staff">
                  {t.staff.addStaff}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder={t.staff.searchPlaceholder}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="ps-10"
          data-testid="input-search-staff"
        />
      </div>

      <StaffTable
        staff={filteredStaff}
        onEdit={handleEditStaff}
        onDeactivate={handleDeactivate}
      />

      {filteredStaff.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">{t.staff.noStaffFound}</p>
        </div>
      )}

      <Dialog open={editStaffOpen} onOpenChange={setEditStaffOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.staff.editStaff}</DialogTitle>
          </DialogHeader>
          {selectedStaff && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="editStaffName">{t.customers.fullName}</Label>
                <Input
                  id="editStaffName"
                  value={selectedStaff.name}
                  onChange={(e) =>
                    setSelectedStaff({ ...selectedStaff, name: e.target.value })
                  }
                  data-testid="input-edit-staff-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editStaffEmail">{t.common.email}</Label>
                <Input
                  id="editStaffEmail"
                  type="email"
                  value={selectedStaff.email}
                  onChange={(e) =>
                    setSelectedStaff({ ...selectedStaff, email: e.target.value })
                  }
                  data-testid="input-edit-staff-email"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editStaffRole">{t.staff.role}</Label>
                <Select
                  value={selectedStaff.role}
                  onValueChange={(value: StaffRole) =>
                    setSelectedStaff({ ...selectedStaff, role: value })
                  }
                >
                  <SelectTrigger id="editStaffRole" data-testid="select-edit-staff-role">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">{t.roles.admin}</SelectItem>
                    <SelectItem value="manager">{t.roles.manager}</SelectItem>
                    <SelectItem value="staff">{t.roles.staff}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setEditStaffOpen(false)}>
                  {t.common.cancel}
                </Button>
                <Button onClick={handleSaveEdit} data-testid="button-save-staff">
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
