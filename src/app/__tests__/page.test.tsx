import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Home from "../page";
import { fetchAllProducts } from "../../lib/products";

jest.mock("../../lib/products");
jest.mock("../../components/ProductTile", () => {
  return function DummyProductTile({ product }: { product: any }) {
    return <div data-testid="product-tile">{product.title}</div>;
  };
});

const mockedFetchAllProducts = fetchAllProducts as jest.Mock;

describe("Home page", () => {
  it("renders header text", async () => {
    mockedFetchAllProducts.mockResolvedValueOnce({ products: [], error: null });

    render(await Home());

    expect(
      screen.getByRole("heading", { name: /your store/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/modern essentials for everyday life/i)
    ).toBeInTheDocument();
  });

  it("renders error state", async () => {
    mockedFetchAllProducts.mockResolvedValueOnce({
      products: [],
      error: "Something went wrong",
    });

    render(await Home());

    expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /try again/i })).toHaveAttribute(
      "href",
      "/"
    );
  });

  it("renders list of products", async () => {
    mockedFetchAllProducts.mockResolvedValueOnce({
      error: null,
      products: [
        { id: 1, title: "Product 1" },
        { id: 2, title: "Product 2" },
      ],
    });

    render(await Home());

    expect(screen.getByRole("heading", { name: /products/i })).toBeInTheDocument();
    const items = screen.getAllByTestId("product-tile");
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent("Product 1");
    expect(items[1]).toHaveTextContent("Product 2");
  });
});
