import fs from "node:fs";

// One source for all three placements. Unpublished/hidden products never render.
function publishedProducts(catalog) {
  return catalog.products
    .filter(product => product.published === true && product.visible === true)
    .map(product => ({
      ...product,
      displayPrice: new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: product.currency
      }).format(product.price)
    }));
}

export default function () {
  const catalog = JSON.parse(fs.readFileSync(new URL("./plannerCatalog.json", import.meta.url), "utf8"));
  const products = publishedProducts(catalog);
  return Object.fromEntries(["home", "shop", "nursingLife"].map(placement => [
    placement,
    products.filter(product => product.placements.includes(placement))
  ]));
}
