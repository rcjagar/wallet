/**
 * @method scrollTo
 * @param {number} visibleItemCount 
 * @description moving the scroll to horizontal (left/right)
 */
export const scrollTo = (element, visibleItemCount) => {
  if (!element) return;
  const moveTo = el.scrollLeft + (visibleItemCount * itemSize);
  element.scrollTo({
    behavior: 'smooth',
    left: moveTo,
  });
};
