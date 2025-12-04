import { CreateOrderDialog } from "../CreateOrderDialog";

export default function CreateOrderDialogExample() {
  return (
    <CreateOrderDialog
      onSubmit={(data) => console.log("Order created:", data)}
    />
  );
}
