"use client";

import { useState } from "react";
import { Plus, Trash, Check } from "lucide-react";
import { Category } from "@/lib/types";

export default function ManageCategoriesClient({
  categories,
}: {
  categories: Category[];
}) {
  const [selectedCategoryType, setSelectedCategoryType] = useState("EXP");
  const [newCategory, setNewCategory] = useState(false);

  return (
    <div className="text-accent2 flex flex-col px-5 py-6 gap-6">
      {/* CategoryType Select & Add New Button*/}
      <div className="flex justify-between">
        <select
          name="
      "
          id=""
          className="bg-secondary px-4 py-2 rounded-[8px] w-min"
          onChange={(e) => {
            setSelectedCategoryType(e.target.value);
          }}
        >
          <option value="EXP">Expense</option>
          <option value="INC">Income</option>
        </select>
        <button
          className=" flex gap-2 px-4 py-2 bg-[#1D81BF] text-accent2 w-min text-nowrap rounded-[8px]"
          onClick={() => {
            setNewCategory(!newCategory);
          }}
        >
          {!newCategory ? "Add New" : "Save"}
          {!newCategory ? <Plus /> : <Check />}
        </button>
      </div>
      <div className="flex flex-col gap-2 w-full" id="categoryWrapper">
        {categories.map((item) => {
          if (item.categoryType === selectedCategoryType) {
            return (
              <div
                className="w-full flex justify-between px-6 py-2 rounded-[8px]"
                style={{ border: "1px solid" + item.hexCode }}
              >
                <h1>{item.name}</h1>
                <Trash color="#EF0707" />
              </div>
            );
          }
        })}
      </div>
    </div>
  );
}
