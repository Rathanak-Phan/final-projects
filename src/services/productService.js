const BASE_URL = "https://dummyjson.com/products";

export async function getProducts(limit = 30, skip = 0) {
  const response = await fetch(`${BASE_URL}?limit=${limit}&skip=${skip}`);
  if (!response.ok) throw new Error("Failed to fetch products");
  return response.json();
}


export async function getCategories(limit = 4) {
  const response = await fetch(`${BASE_URL}/categories`);
  if (!response.ok) throw new Error("Failed to fetch categories");
  const data = await response.json();
  return limit ? data.slice(0, limit) : data;
}

export async function getProductsByCategory(categorySlug) {
  const response = await fetch(`${BASE_URL}/category/${encodeURIComponent(categorySlug)}`);
  if (!response.ok) throw new Error("Failed to fetch category products");
  return response.json();
}

export async function searchProductsByCategories(query, categorySlugs) {
  const q = query.trim().toLowerCase();
  if (!q || !categorySlugs.length) {
    return { products: [] };
  }

  const results = await Promise.all(
    categorySlugs.map((slug) => getProductsByCategory(slug))
  );

  // Deduplicate by product id in case a product appears in multiple lists
  const uniqueMap = new Map();
  for (const res of results) {
    for (const item of res.products || []) {
      uniqueMap.set(item.id, item);
    }
  }

  const filtered = Array.from(uniqueMap.values()).filter((product) => {
    const title = product.title?.toLowerCase() || "";
    const description = product.description?.toLowerCase() || "";
    const category = product.category?.toLowerCase() || "";
    return title.includes(q) || description.includes(q) || category.includes(q);
  });

  return { products: filtered };
}