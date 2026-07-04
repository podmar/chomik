import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import InventoryPage from "./InventoryPage";
import { mockItems } from "../../mocks/items";

describe("InventoryPage", () => {
  it("renders all items by default", () => {
    render(<InventoryPage />);
    mockItems.forEach((item) => {
      expect(screen.getByText(item.name)).toBeDefined();
    });
  });

  it("filters items by search term", async () => {
    render(<InventoryPage />);
    await userEvent.type(screen.getByPlaceholderText("Search items..."), "milk");
    expect(screen.getByText("Whole Milk")).toBeDefined();
    expect(screen.queryByText("Spaghetti")).toBeNull();
  });

  it("shows empty state when no items match", async () => {
    render(<InventoryPage />);
    await userEvent.type(screen.getByPlaceholderText("Search items..."), "xyz");
    expect(screen.getByText("No items found")).toBeDefined();
  });
});
