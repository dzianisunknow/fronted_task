import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import ProductTile from "../../components/ProductTile";
import { Product } from "../../types";

jest.mock("next/image", () => {
  return function MockedImage(props: any) {
    return <img {...props} />;
  };
});

describe("ProductTile", () => {
  const mockProduct: Product = {
    id: 1,
    title: "Test Product",
    price: 99,
    description: "Test description",
    category: "Category",
    image: "/test.png",
    rating: { rate: 4, count: 10 },
  };

  it("renders product title and price", () => {
    render(<ProductTile product={mockProduct} />);

    expect(screen.getByText("Test Product")).toBeInTheDocument();
    expect(screen.getByText("99")).toBeInTheDocument();
  });

  it("renders product image with correct alt", () => {
    render(<ProductTile product={mockProduct} />);

    const img = screen.getByRole("img", { name: "Test Product" });
    expect(img).toHaveAttribute("src", "/test.png");
  });

  it("links to the product details page", () => {
    render(<ProductTile product={mockProduct} />);

    const link = screen.getByRole("link", { name: "Test Product" });
    expect(link).toHaveAttribute("href", "/products/1");
  });
});
