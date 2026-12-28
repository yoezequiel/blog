// timeZone UTC: la fecha del frontmatter es un día, no un instante.
export const formatDate = (date: Date) =>
  date.toLocaleDateString('es-AR', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
