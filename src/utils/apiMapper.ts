// https://www.xjavascript.com/blog/mapper-typescript/
export const apiToProductMapper = (apiData) => {
  return {
    id: apiData.id,
    title: apiData.title,
    category: apiData.category,
    price: apiData.price,
    stock: apiData.stock,
  };
};
