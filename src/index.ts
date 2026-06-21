import type { Core } from '@strapi/strapi';

const CUSTOMER_UID = 'api::customer.customer';
const VEHICLE_UID = 'api::vehicle.vehicle';
const NOTE_UID = 'api::note.note';

const publicCrudActions = [
  'api::customer.customer.find',
  'api::customer.customer.findOne',
  'api::customer.customer.create',
  'api::customer.customer.update',
  'api::customer.customer.delete',
  'api::customer.customer.search',
  'api::customer.customer.sorted',
  'api::vehicle.vehicle.find',
  'api::vehicle.vehicle.findOne',
  'api::vehicle.vehicle.create',
  'api::vehicle.vehicle.update',
  'api::vehicle.vehicle.delete',
  'api::vehicle.vehicle.search',
  'api::vehicle.vehicle.sorted',
  'api::note.note.find',
  'api::note.note.findOne',
  'api::note.note.create',
  'api::note.note.update',
  'api::note.note.delete',
  'api::note.note.search',
  'api::note.note.sorted',
];

const vehicleBrands = ['Volkswagen', 'Renault', 'Toyota', 'Ford', 'Skoda'];
const vehicleModels = ['Golf', 'Clio', 'Corolla', 'Focus', 'Octavia'];

async function enablePublicCrudPermissions(strapi: Core.Strapi) {
  const roleQuery = strapi.db.query('plugin::users-permissions.role');
  const permissionQuery = strapi.db.query('plugin::users-permissions.permission');
  const publicRole = await roleQuery.findOne({ where: { type: 'public' } });

  if (!publicRole) {
    strapi.log.warn('Public role not found. Public REST permissions were not seeded.');
    return;
  }

  for (const action of publicCrudActions) {
    const permission = await permissionQuery.findOne({
      where: { action, role: { id: publicRole.id } },
    });

    if (!permission) {
      await permissionQuery.create({
        data: {
          action,
          role: publicRole.id,
        },
      });
    }
  }
}

async function seedData(strapi: Core.Strapi) {
  if (process.env.STRAPI_SEED !== 'true') {
    return;
  }

  const app = strapi as any;
  const existingCustomers = await strapi.db.query(CUSTOMER_UID).count();
  const existingVehicles = await strapi.db.query(VEHICLE_UID).count();
  const existingNotes = await strapi.db.query(NOTE_UID).count();

  if (existingCustomers >= 100 && existingVehicles >= 100 && existingNotes >= 100) {
    strapi.log.info('Seed data already exists. Skipping deterministic seed.');
    return;
  }

  const customers = [];
  const vehicles = [];

  for (let i = 1; i <= 100; i += 1) {
    const customer = await app.entityService.create(CUSTOMER_UID, {
      data: {
        firstName: `Ime${i}`,
        lastName: `Priimek${i}`,
        email: `uporabnik${i}@example.com`,
        phone: `040-000-${String(i).padStart(3, '0')}`,
        address: `Naslov ${i}`,
      },
    });

    customers.push(customer);
  }

  for (let i = 1; i <= 100; i += 1) {
    const brandIndex = (i - 1) % vehicleBrands.length;
    const vehicle = await app.entityService.create(VEHICLE_UID, {
      data: {
        brand: vehicleBrands[brandIndex],
        model: vehicleModels[brandIndex],
        vin: `VIN${String(i).padStart(15, '0')}`,
        registrationNumber: `MB-${String(i).padStart(3, '0')}-AA`,
        vehicleType: 'osebno vozilo',
        year: 2010 + i,
        customer: customers[i - 1].id,
      },
    });

    vehicles.push(vehicle);
  }

  for (let i = 1; i <= 100; i += 1) {
    await app.entityService.create(NOTE_UID, {
      data: {
        title: `Servis ${i}`,
        content: 'Menjava olja, diagnostika in pregled vozila.',
        customer: customers[i - 1].id,
        vehicle: vehicles[i - 1].id,
      },
    });
  }

  strapi.log.info('Seeded 100 customers, 100 vehicles and 100 notes.');
}

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await enablePublicCrudPermissions(strapi);
    await seedData(strapi);
  },
};
