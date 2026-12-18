export default {
  pagination: {
    // Retain category membership; generate only the category entry pages
    // that have not been consolidated into dedicated editorial hubs.
    before: categories => categories.filter(category => category.slug !== "nursing-life")
  }
};
