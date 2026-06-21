import { factories } from '@strapi/strapi';
import { handleControllerError, successResponse } from '../../../utils/api-error';
import { mapNote, mapNotes } from '../utils/note.mapper';
import { validateNoteCreate, validateNoteUpdate } from '../validators/note.validator';

const service = (strapi: any) => strapi.service('api::note.note');

export default factories.createCoreController('api::note.note', ({ strapi }) => ({
  async find(ctx) {
    try {
      const notes = await service(strapi).find(ctx.query);
      ctx.body = successResponse(mapNotes(notes));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },

  async findOne(ctx) {
    try {
      const note = await service(strapi).findOne(ctx.params.documentId || ctx.params.id);
      ctx.body = successResponse(mapNote(note));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },

  async create(ctx) {
    try {
      const data = validateNoteCreate(ctx.request.body);
      const note = await service(strapi).create(data);
      ctx.status = 201;
      ctx.body = successResponse(mapNote(note));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },

  async update(ctx) {
    try {
      const data = validateNoteUpdate(ctx.request.body);
      const note = await service(strapi).update(ctx.params.documentId || ctx.params.id, data);
      ctx.body = successResponse(mapNote(note));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },

  async delete(ctx) {
    try {
      const note = await service(strapi).delete(ctx.params.documentId || ctx.params.id);
      ctx.body = successResponse(mapNote(note));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },

  async search(ctx) {
    try {
      const notes = await service(strapi).search(ctx.query.query);
      ctx.body = successResponse(mapNotes(notes));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },

  async sorted(ctx) {
    try {
      const notes = await service(strapi).sorted(ctx.query.sortBy, ctx.query.order);
      ctx.body = successResponse(mapNotes(notes));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },
}));
