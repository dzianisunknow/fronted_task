import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import ProductPage from "../../app/products/[id]/page";
import { fetchProductById } from "../../lib/products";

jest.mock("next/image", () => {
  return function MockedImage(props: any) {
    return <img {...props} />;
  };
});

jest.mock("../../lib/products");
const mockedFetchProductById = fetchProductById as jest.Mock;

describe("ProductPage", () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it("renders product title and details when product exists", async () => {
    mockedFetchProductById.mockResolvedValueOnce({
      product: {
        id: 1,
        title: "Test Product",
        price: 123,
        description: "Test description",
        category: "Test cat",
        image: "/test.png",
        rating: { rate: 4, count: 10 },
      },
    });

    render(await ProductPage({ params: { id: "1" } }));

    expect(screen.getByRole("heading", { name: "Test Product" })).toBeInTheDocument();
    expect(screen.getByText("123")).toBeInTheDocument();
    expect(screen.getByText("Test description")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /add to cart/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /buy now/i })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Test Product" })).toHaveAttribute("src", "/test.png");
  });

  it("renders error state when product is not found", async () => {
    mockedFetchProductById.mockResolvedValueOnce({
      product: null,
      error: "We couldn’t load this product right now. Please try again shortly.",
    });

    render(await ProductPage({ params: { id: "123" } }));

    expect(
      screen.getByText(/couldn’t load this product/i)
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /try again/i })).toHaveAttribute("href", "/");
  });

  it("renders default title when product has no title", async () => {
    mockedFetchProductById.mockResolvedValueOnce({
      product: {
        id: 2,
        title: "",
        price: 50,
        description: "No title product",
        category: "Misc",
        image: "/no-title.png",
        rating: { rate: 0, count: 0 },
      },
    });

    render(await ProductPage({ params: { id: "2" } }));

    expect(screen.getByRole("heading", { name: "Product" })).toBeInTheDocument();
  });
});
