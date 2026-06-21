import { factories } from '@strapi/strapi';
import { handleControllerError, successResponse } from '../../../utils/api-error';
import { mapVehicle, mapVehicles } from '../utils/vehicle.mapper';
import { validateVehicleCreate, validateVehicleUpdate } from '../validators/vehicle.validator';

const service = (strapi: any) => strapi.service('api::vehicle.vehicle');

export default factories.createCoreController('api::vehicle.vehicle', ({ strapi }) => ({
  async find(ctx) {
    try {
      const vehicles = await service(strapi).find(ctx.query);
      ctx.body = successResponse(mapVehicles(vehicles));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },

  async findOne(ctx) {
    try {
      const vehicle = await service(strapi).findOne(ctx.params.documentId || ctx.params.id);
      ctx.body = successResponse(mapVehicle(vehicle));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },

  async create(ctx) {
    try {
      const data = validateVehicleCreate(ctx.request.body);
      const vehicle = await service(strapi).create(data);
      ctx.status = 201;
      ctx.body = successResponse(mapVehicle(vehicle));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },

  async update(ctx) {
    try {
      const data = validateVehicleUpdate(ctx.request.body);
      const vehicle = await service(strapi).update(ctx.params.documentId || ctx.params.id, data);
      ctx.body = successResponse(mapVehicle(vehicle));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },

  async delete(ctx) {
    try {
      const vehicle = await service(strapi).delete(ctx.params.documentId || ctx.params.id);
      ctx.body = successResponse(mapVehicle(vehicle));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },

  async search(ctx) {
    try {
      const vehicles = await service(strapi).search(ctx.query.query);
      ctx.body = successResponse(mapVehicles(vehicles));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },

  async sorted(ctx) {
    try {
      const vehicles = await service(strapi).sorted(ctx.query.sortBy, ctx.query.order);
      ctx.body = successResponse(mapVehicles(vehicles));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },
}));
