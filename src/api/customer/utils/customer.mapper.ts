export const mapCustomer = (customer: any) => {
  if (!customer) {
    return customer;
  }

  return {
    documentId: customer.documentId,
    id: customer.id,
    firstName: customer.firstName,
    lastName: customer.lastName,
    email: customer.email,
    phone: customer.phone,
    address: customer.address,
    createdAt: customer.createdAt,
    updatedAt: customer.updatedAt,
  };
};

export const mapCustomers = (customers: any[]) => customers.map(mapCustomer);
