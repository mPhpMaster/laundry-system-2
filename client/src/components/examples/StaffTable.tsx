import { StaffTable, Staff } from "../StaffTable";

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
];

export default function StaffTableExample() {
  return (
    <StaffTable
      staff={mockStaff}
      onEdit={(id) => console.log("Edit staff:", id)}
      onDeactivate={(id) => console.log("Deactivate staff:", id)}
    />
  );
}
