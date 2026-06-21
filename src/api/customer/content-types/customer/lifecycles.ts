const normalizeCustomer = (data: any = {}) => {
  if (typeof data.firstName === 'string') data.firstName = data.firstName.trim();
  if (typeof data.lastName === 'string') data.lastName = data.lastName.trim();
  if (typeof data.email === 'string') data.email = data.email.trim().toLowerCase();
  if (typeof data.phone === 'string') data.phone = data.phone.trim();
  if (typeof data.address === 'string') data.address = data.address.trim();
};

export default {
  beforeCreate(event: any) {
    normalizeCustomer(event.params.data);
  },

  beforeUpdate(event: any) {
    normalizeCustomer(event.params.data);
  },
};
