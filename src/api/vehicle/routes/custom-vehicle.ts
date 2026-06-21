export default {
  routes: [
    {
      method: 'GET',
      path: '/vehicles/search',
      handler: 'vehicle.search',
      config: {
        auth: false,
      },
    },
    {
      method: 'GET',
      path: '/vehicles/sorted',
      handler: 'vehicle.sorted',
      config: {
        auth: false,
      },
    },
  ],
};
