import { RevenueChart } from "../RevenueChart";

// todo: remove mock functionality
const mockRevenueData = [
  { date: "Mon", revenue: 420 },
  { date: "Tue", revenue: 580 },
  { date: "Wed", revenue: 350 },
  { date: "Thu", revenue: 720 },
  { date: "Fri", revenue: 890 },
  { date: "Sat", revenue: 1250 },
  { date: "Sun", revenue: 650 },
];

export default function RevenueChartExample() {
  return <RevenueChart data={mockRevenueData} />;
}
