export default {
  routes: [
    {
      method: 'GET',
      path: '/customers/search',
      handler: 'customer.search',
      config: {
        auth: false,
      },
    },
    {
      method: 'GET',
      path: '/customers/sorted',
      handler: 'customer.sorted',
      config: {
        auth: false,
      },
    },
  ],
};
