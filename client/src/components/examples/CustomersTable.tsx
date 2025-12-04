import { CustomersTable, Customer } from "../CustomersTable";

// todo: remove mock functionality
const mockCustomers: Customer[] = [
  {
    id: "1",
    name: "Ahmed Hassan",
    phone: "+966 50 123 4567",
    email: "ahmed@email.com",
    totalOrders: 12,
    totalSpent: 580.00,
    lastVisit: "Dec 3, 2024",
  },
  {
    id: "2",
    name: "Sara Mohammed",
    phone: "+966 55 987 6543",
    email: "sara@email.com",
    totalOrders: 8,
    totalSpent: 425.50,
    lastVisit: "Dec 2, 2024",
  },
  {
    id: "3",
    name: "Omar Ali",
    phone: "+966 54 456 7890",
    email: "omar@email.com",
    totalOrders: 15,
    totalSpent: 890.00,
    lastVisit: "Dec 1, 2024",
  },
  {
    id: "4",
    name: "Fatima Khalid",
    phone: "+966 56 321 0987",
    email: "fatima@email.com",
    totalOrders: 5,
    totalSpent: 215.00,
    lastVisit: "Nov 28, 2024",
  },
];

export default function CustomersTableExample() {
  return (
    <CustomersTable
      customers={mockCustomers}
      onViewCustomer={(id) => console.log("View customer:", id)}
    />
  );
}
