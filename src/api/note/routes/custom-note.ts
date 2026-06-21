export default {
  routes: [
    {
      method: 'GET',
      path: '/notes/search',
      handler: 'note.search',
      config: {
        auth: false,
      },
    },
    {
      method: 'GET',
      path: '/notes/sorted',
      handler: 'note.sorted',
      config: {
        auth: false,
      },
    },
  ],
};
