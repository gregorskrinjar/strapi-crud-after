import { ApiError } from '../../../utils/api-error';

const payloadData = (payload: any) => payload?.data || payload || {};

export const validateVehicleCreate = (payload: any) => {
  const data = payloadData(payload);
  const errors: string[] = [];

  if (!data.customer) errors.push('customer is required.');
  if (!data.brand) errors.push('brand is required.');
  if (!data.model) errors.push('model is required.');
  if (!data.vin) errors.push('vin is required.');
  if (!data.registrationNumber) errors.push('registrationNumber is required.');

  if (errors.length) {
    throw new ApiError({ message: 'Vehicle validation failed.', errors });
  }

  return data;
};

export const validateVehicleUpdate = (payload: any) => {
  return payloadData(payload);
};
