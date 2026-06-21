const normalizeNote = (data: any = {}) => {
  if (typeof data.title === 'string') data.title = data.title.trim();
  if (typeof data.content === 'string') data.content = data.content.trim();
};

export default {
  beforeCreate(event: any) {
    normalizeNote(event.params.data);
  },

  beforeUpdate(event: any) {
    normalizeNote(event.params.data);
  },
};
