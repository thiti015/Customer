
import customers from '../data/customers.mock.ts';

export const customerService = {
  fetchCustomers: async () => {
    return new Promise(resolve =>
      setTimeout(() => resolve(customers), 1500)
    );
  },
};
