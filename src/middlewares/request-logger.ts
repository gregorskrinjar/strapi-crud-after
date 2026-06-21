export default (_config: unknown, { strapi }: { strapi: any }) => {
  return async (ctx: any, next: () => Promise<void>) => {
    const startedAt = Date.now();

    await next();

    if (ctx.path.startsWith('/api/')) {
      strapi.log.info(`${ctx.method} ${ctx.path} ${ctx.status} ${Date.now() - startedAt}ms`);
    }
  };
};
