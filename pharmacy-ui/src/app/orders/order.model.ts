export interface Order {
  id?: number;
  medicineId: number;
  quantity: number;
  status?: string; // Pending, Approved, Rejected, Delivered
}
