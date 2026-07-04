import { useState } from "react";
import { mockItems } from "../../mocks/items";
import ItemCard from "./ItemCard";

export default function InventoryPage() {
  const [search, setSearch] = useState("");

  const filtered = mockItems.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-100">
        <input
          type="search"
          placeholder="Search items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl bg-gray-100 px-4 py-2 text-sm outline-none placeholder:text-gray-400"
        />
      </div>
      <div className="flex-1 overflow-y-auto">
        {filtered.length === 0 ? (
          <p className="text-center text-gray-400 text-sm mt-8">No items found</p>
        ) : (
          filtered.map((item) => <ItemCard key={item.id} item={item} />)
        )}
      </div>
    </div>
  );
}
