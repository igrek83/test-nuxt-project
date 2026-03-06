export default (number: number): string => {
  return new Intl.NumberFormat('ru').format(number);
};
