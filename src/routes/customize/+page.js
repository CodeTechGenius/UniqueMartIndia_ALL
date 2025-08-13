export async function load({ params, url }) {
  // Get any query parameters for pre-selected options
  const preSelectedDesign = url.searchParams.get('design');
  const preSelectedColor = url.searchParams.get('color') || 'white';
  const preSelectedSize = url.searchParams.get('size') || 'M';

  return {
    preSelectedDesign,
    preSelectedColor,
    preSelectedSize
  };
}
