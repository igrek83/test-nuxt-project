export default (
  top: number = 0,
  behavior: 'auto' | 'smooth' = 'auto',
): void => {
  window.scrollTo({
    top: top,
    behavior: behavior,
  });
};
