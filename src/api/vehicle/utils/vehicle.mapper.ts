import { mapCustomer } from '../../customer/utils/customer.mapper';

export const mapVehicle = (vehicle: any) => {
  if (!vehicle) {
    return vehicle;
  }

  return {
    documentId: vehicle.documentId,
    id: vehicle.id,
    brand: vehicle.brand,
    model: vehicle.model,
    vin: vehicle.vin,
    registrationNumber: vehicle.registrationNumber,
    vehicleType: vehicle.vehicleType,
    year: vehicle.year,
    customer: vehicle.customer ? mapCustomer(vehicle.customer) : vehicle.customer,
    createdAt: vehicle.createdAt,
    updatedAt: vehicle.updatedAt,
  };
};

export const mapVehicles = (vehicles: any[]) => vehicles.map(mapVehicle);
