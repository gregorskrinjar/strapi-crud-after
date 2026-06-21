import { ApiError } from './api-error';

export type RepositoryOptions = Record<string, unknown>;

export const createDocumentRepository = (strapi: any, uid: string) => {
  const documents = strapi.documents(uid);

  return {
    findMany(params: RepositoryOptions = {}) {
      return documents.findMany(params);
    },

    async findOne(documentId: string, params: RepositoryOptions = {}) {
      const entity = await documents.findOne({ documentId, ...params });

      if (!entity) {
        throw new ApiError({
          status: 404,
          message: 'Entity not found.',
          errors: [`No ${uid} entity exists for documentId ${documentId}.`],
        });
      }

      return entity;
    },

    create(data: Record<string, unknown>, params: RepositoryOptions = {}) {
      return documents.create({ data, ...params });
    },

    async update(documentId: string, data: Record<string, unknown>, params: RepositoryOptions = {}) {
      await this.findOne(documentId);
      return documents.update({ documentId, data, ...params });
    },

    async delete(documentId: string) {
      await this.findOne(documentId);
      return documents.delete({ documentId });
    },
  };
};
