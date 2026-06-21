import { ApiError } from '../../../utils/api-error';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const payloadData = (payload: any) => payload?.data || payload || {};

export const validateCustomerCreate = (payload: any) => {
  const data = payloadData(payload);
  const errors: string[] = [];

  if (!data.firstName) errors.push('firstName is required.');
  if (!data.lastName) errors.push('lastName is required.');
  if (!data.email) errors.push('email is required.');
  if (data.email && !emailPattern.test(String(data.email))) errors.push('email must be valid.');

  if (errors.length) {
    throw new ApiError({ message: 'Customer validation failed.', errors });
  }

  return data;
};

export const validateCustomerUpdate = (payload: any) => {
  const data = payloadData(payload);
  const errors: string[] = [];

  if (data.email && !emailPattern.test(String(data.email))) errors.push('email must be valid.');

  if (errors.length) {
    throw new ApiError({ message: 'Customer validation failed.', errors });
  }

  return data;
};
