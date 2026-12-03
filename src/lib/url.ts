// Membuat tautan yang tetap benar bila situs dipasang di subfolder (mis. GitHub Pages).
export const u = (path = '') =>
  import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');

export const img = (name: string) => u(`img/${name}`);
