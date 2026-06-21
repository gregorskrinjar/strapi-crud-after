import { factories } from '@strapi/strapi';
import { handleControllerError, successResponse } from '../../../utils/api-error';
import { mapCustomer, mapCustomers } from '../utils/customer.mapper';
import { validateCustomerCreate, validateCustomerUpdate } from '../validators/customer.validator';

const service = (strapi: any) => strapi.service('api::customer.customer');

export default factories.createCoreController('api::customer.customer', ({ strapi }) => ({
  async find(ctx) {
    try {
      const customers = await service(strapi).find(ctx.query);
      ctx.body = successResponse(mapCustomers(customers));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },

  async findOne(ctx) {
    try {
      const customer = await service(strapi).findOne(ctx.params.documentId || ctx.params.id);
      ctx.body = successResponse(mapCustomer(customer));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },

  async create(ctx) {
    try {
      const data = validateCustomerCreate(ctx.request.body);
      const customer = await service(strapi).create(data);
      ctx.status = 201;
      ctx.body = successResponse(mapCustomer(customer));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },

  async update(ctx) {
    try {
      const data = validateCustomerUpdate(ctx.request.body);
      const customer = await service(strapi).update(ctx.params.documentId || ctx.params.id, data);
      ctx.body = successResponse(mapCustomer(customer));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },

  async delete(ctx) {
    try {
      const customer = await service(strapi).delete(ctx.params.documentId || ctx.params.id);
      ctx.body = successResponse(mapCustomer(customer));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },

  async search(ctx) {
    try {
      const customers = await service(strapi).search(ctx.query.query);
      ctx.body = successResponse(mapCustomers(customers));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },

  async sorted(ctx) {
    try {
      const customers = await service(strapi).sorted(ctx.query.sortBy, ctx.query.order);
      ctx.body = successResponse(mapCustomers(customers));
    } catch (error) {
      handleControllerError(ctx, error);
    }
  },
}));
