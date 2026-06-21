import { factories } from '@strapi/strapi';
import { createDocumentRepository } from '../../../utils/document-repository';

const UID = 'api::vehicle.vehicle';

export default factories.createCoreService(UID, ({ strapi }) => {
  const repository = createDocumentRepository(strapi, UID);

  return {
    async find(params = {}) {
      return repository.findMany({ ...params, populate: '*' });
    },

    async findOne(documentId: string) {
      return repository.findOne(documentId, { populate: '*' });
    },

    async create(data: Record<string, unknown>) {
      return repository.create(data, { populate: '*' });
    },

    async update(documentId: string, data: Record<string, unknown>) {
      return repository.update(documentId, data, { populate: '*' });
    },

    async delete(documentId: string) {
      return repository.delete(documentId);
    },

    async search(query = '') {
      const value = String(query).trim();

      if (!value) {
        return [];
      }

      return repository.findMany({
        filters: {
          $or: [
            { brand: { $containsi: value } },
            { model: { $containsi: value } },
            { vin: { $containsi: value } },
            { registrationNumber: { $containsi: value } },
            { vehicleType: { $containsi: value } },
          ],
        },
        populate: '*',
      });
    },

    async sorted(sortBy = 'year', order = 'desc') {
      const allowedFields = ['createdAt', 'updatedAt', 'brand', 'model', 'year'];
      const field = allowedFields.includes(String(sortBy)) ? String(sortBy) : 'year';
      const direction = String(order).toLowerCase() === 'asc' ? 'asc' : 'desc';

      return repository.findMany({
        sort: [{ [field]: direction }],
        populate: '*',
      });
    },
  };
});
