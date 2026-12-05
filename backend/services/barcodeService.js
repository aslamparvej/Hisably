
import { PRODUCT_DATABASES } from "../config/productDatabases.js";

const FIELDS = [
  "product_name",
  "brands",
  "categories",
  "ingredients_text",
  "image_url",
  "quantity",
  "code",
].join(",");

const normalizeProduct = (product, source, barcode) => ({
  name: product.product_name || "",
  barcode: product.code || barcode,
  brand: product.brands || "",
  category: product.categories || "",
  description: product.ingredients_text || "",
  image: product.image_url || "",
  quantity: product.quantity || "",
  source,
});

export const getExternalProduct = async (barcode) => {
  let successfulRequests = 0;
  const errors = [];

  for (const database of PRODUCT_DATABASES) {
    try {
      const url =
        `${database.url}/${encodeURIComponent(barcode)}.json` +
        `?fields=${FIELDS}`;

      const response = await fetch(url, {
        headers: {
          "User-Agent":
            "Hisably/1.0 (https://hisably.com; support@hisably.in)",
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(8000),
      });

      if (response.status === 404) {
        successfulRequests++;
        continue;
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const result = await response.json();
      successfulRequests++;

      if (result.status !== 1 || !result.product) {
        continue;
      }

      const product = normalizeProduct(
        result.product,
        database.name,
        barcode
      );

      if (!product.name) {
        continue;
      }

      console.log("Product found:", database.name);
      console.log("Product details:", product);
      return product;

    } catch (error) {
      errors.push({
        provider: database.name,
        message: error.message,
      });

      console.error(
        `${database.name} failed:`,
        error.message
      );
    }
  }

  // Every provider failed due to network/server errors.
  if (successfulRequests === 0 && errors.length > 0) {
    throw new Error("All external product databases are unavailable");
  }

  return null;
};
