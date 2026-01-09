import { create } from 'zustand';
import { Customer } from '../models/Customer';

interface CustomerState {
  customers: Customer[];
  setCustomers: (customers: Customer[]) => void;
  updateCustomer: (customer: Customer) => void;
}

export const useCustomerStore = create<CustomerState>((set) => ({
  customers: [],
  setCustomers: (customers: Customer[]) => set({ customers }),
  updateCustomer: (customer: Customer) =>
    set((state: CustomerState) => ({
      customers: state.customers.map((c) =>
        c.id === customer.id ? { ...c, ...customer } : c
      ),
    })),
}));
