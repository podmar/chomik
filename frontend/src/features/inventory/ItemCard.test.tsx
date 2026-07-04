import { render, screen } from "@testing-library/react";
import ItemCard from "./ItemCard";
import { mockItems } from "../../mocks/items";

describe("ItemCard", () => {
  it("renders the item name", () => {
    render(<ItemCard item={mockItems[0]} />);
    expect(screen.getByText("Whole Milk")).toBeDefined();
  });

  it("renders brand and unit when brand is present", () => {
    render(<ItemCard item={mockItems[0]} />);
    expect(screen.getByText("Organic Valley · litre")).toBeDefined();
  });

  it("renders just unit when brand is null", () => {
    render(<ItemCard item={{ ...mockItems[0], brand: null }} />);
    expect(screen.getByText("litre")).toBeDefined();
  });
});
