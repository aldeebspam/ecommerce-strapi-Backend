'use strict';

import { factories } from '@strapi/strapi';
import { Context } from 'koa';

export default factories.createCoreController('api::product.product', ({ strapi }) => ({
  async findOne(ctx: Context) {
    const { id } = ctx.params;

    const numericId = Number(id);
    if (!id || isNaN(numericId)) {
      return ctx.badRequest('Invalid ID');
    }

    const entity = await strapi.db.query('api::product.product').findOne({
      where: { id: numericId },
      populate: {
        banner: true,
        files: true,
      },
    });

    if (!entity) {
      return ctx.notFound('Product not found');
    }

    const sanitizedEntity = await this.sanitizeOutput(entity, ctx);

    return this.transformResponse(sanitizedEntity);
  },
}));
