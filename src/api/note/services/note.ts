import { factories } from '@strapi/strapi';
import { createDocumentRepository } from '../../../utils/document-repository';

const UID = 'api::note.note';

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
          $or: [{ title: { $containsi: value } }, { content: { $containsi: value } }],
        },
        populate: '*',
      });
    },

    async sorted(sortBy = 'createdAt', order = 'desc') {
      const allowedFields = ['createdAt', 'updatedAt', 'title'];
      const field = allowedFields.includes(String(sortBy)) ? String(sortBy) : 'createdAt';
      const direction = String(order).toLowerCase() === 'asc' ? 'asc' : 'desc';

      return repository.findMany({
        sort: [{ [field]: direction }],
        populate: '*',
      });
    },
  };
});
