export const formatUnit = (value) => {
  if (typeof value !== 'string') return value;
  return value.replace(/(\d)([a-zA-Z])/g, '$1 $2');
};

export const formatPrice = (value) => {
  if (value == null) return '';
  return Number(value).toFixed(2).replace('.', ',');
};