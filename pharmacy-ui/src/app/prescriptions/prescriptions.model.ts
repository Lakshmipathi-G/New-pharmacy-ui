export interface Prescription {
  id: number;
  customerName: string;
  uploadDate: string;
  fileUrl: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}
