import { ChevronRight } from "lucide-react";
import type { Item } from "../../types/api";

interface Props {
  item: Item;
}

export default function ItemCard({ item }: Props) {
  return (
    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
      <div>
        <p className="font-medium text-gray-900">{item.name}</p>
        <p className="text-sm text-gray-400">
          {item.brand ? `${item.brand} · ` : ""}
          {item.unit}
        </p>
      </div>
      <ChevronRight size={18} className="text-gray-300 shrink-0" />
    </div>
  );
}
