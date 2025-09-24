import { fetchAllProducts, fetchProductById } from "../../lib/products";
import type { Product } from "../../types";

describe("products API helpers", () => {
  const mockProducts: Product[] = [
    { id: 1, title: "Prod 1", price: 10, description: "Desc", category: "Cat", image: "img1", rating: { rate: 4, count: 10 } },
    { id: 2, title: "Prod 2", price: 20, description: "Desc", category: "Cat", image: "img2", rating: { rate: 5, count: 5 } },
  ];

  beforeEach(() => {
    jest.resetAllMocks();
  });

  describe("fetchAllProducts", () => {
    it("returns products on success", async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => mockProducts,
      });

      const result = await fetchAllProducts();
      expect(result.products).toEqual(mockProducts);
      expect(result.error).toBeUndefined();
    });

    it("returns error on network failure", async () => {
      global.fetch = jest.fn().mockRejectedValue(new Error("network error"));

      const result = await fetchAllProducts();
      expect(result.products).toEqual([]);
      expect(result.error).toMatch(/couldn’t load/i);
    });

    it("returns error on non-ok response", async () => {
      global.fetch = jest.fn().mockResolvedValue({ ok: false });

      const result = await fetchAllProducts();
      expect(result.products).toEqual([]);
      expect(result.error).toMatch(/couldn’t load/i);
    });
  });

  describe("fetchProductById", () => {
    it("returns product on success", async () => {
      const mockProduct = mockProducts[0];
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => mockProduct,
      });

      const result = await fetchProductById("1");
      expect(result.product).toEqual(mockProduct);
      expect(result.error).toBeUndefined();
    });

    it("returns error on non-ok response", async () => {
      global.fetch = jest.fn().mockResolvedValue({ ok: false });

      const result = await fetchProductById("123");
      expect(result.product).toBeNull();
      expect(result.error).toMatch(/couldn’t load/i);
    });

    it("returns error on thrown exception", async () => {
      global.fetch = jest.fn().mockRejectedValue(new Error("fetch failed"));

      const result = await fetchProductById("123");
      expect(result.product).toBeNull();
      expect(result.error).toMatch(/couldn’t load/i);
    });
  });
});
