import { ApiError } from '../../../utils/api-error';

const payloadData = (payload: any) => payload?.data || payload || {};

export const validateNoteCreate = (payload: any) => {
  const data = payloadData(payload);
  const errors: string[] = [];

  if (!data.title) errors.push('title is required.');
  if (!data.content) errors.push('content is required.');

  if (errors.length) {
    throw new ApiError({ message: 'Note validation failed.', errors });
  }

  return data;
};

export const validateNoteUpdate = (payload: any) => {
  return payloadData(payload);
};
