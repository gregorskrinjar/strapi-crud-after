'use strict';

process.env.STRAPI_SEED = 'true';

const { createStrapi, compileStrapi } = require('@strapi/core');

async function main() {
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();

  await app.destroy();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
