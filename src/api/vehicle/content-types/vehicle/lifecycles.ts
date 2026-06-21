const normalizeVehicle = (data: any = {}) => {
  if (typeof data.brand === 'string') data.brand = data.brand.trim();
  if (typeof data.model === 'string') data.model = data.model.trim();
  if (typeof data.vin === 'string') data.vin = data.vin.trim().toUpperCase();
  if (typeof data.registrationNumber === 'string') {
    data.registrationNumber = data.registrationNumber.trim().toUpperCase();
  }
  if (typeof data.vehicleType === 'string') data.vehicleType = data.vehicleType.trim();
};

export default {
  beforeCreate(event: any) {
    normalizeVehicle(event.params.data);
  },

  beforeUpdate(event: any) {
    normalizeVehicle(event.params.data);
  },
};
