"use client";

import { useState } from "react";
import { Plus, Trash, Check } from "lucide-react";
import { Category } from "@/lib/types";
import { CreateCategory, DeleteCategory } from "@/lib/app/category";
import DeletePopUp from "@/components/custom/deletePopUp";

export default function ManageCategoriesClient({
  categories,
  userId,
}: {
  categories: Category[];
  userId: number;
}) {
  const [selectedCategoryType, setSelectedCategoryType] = useState("EXP");
  const [newCategory, setNewCategory] = useState(false);
  const [selectedColor, setSelectedColor] = useState("#1C2778");
  const [selectedName, setSelectedName] = useState("Online Purchases");
  const [deletePopUp, setDeletePopUp] = useState(false);

  const [deleteId, setDeleteId] = useState<number | null>(null);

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
            if (newCategory) {
              console.log("hi, you just created new category");

              CreateCategory(
                selectedName,
                selectedColor,
                selectedCategoryType,
                userId,
              );
              setNewCategory(!newCategory);
            } else {
              setNewCategory(!newCategory);
            }
          }}
        >
          {!newCategory ? "Add New" : "Save"}
          {!newCategory ? <Plus /> : <Check />}
        </button>
      </div>
      <div className="flex flex-col gap-2 w-full">
        {newCategory && (
          <div
            className="w-full flex px-6 py-2 rounded-[8px] items-center justify-between"
            style={{ border: "1px solid" + selectedColor }}
          >
            <div className="flex gap-2 items-center">
              <input
                type="color"
                className="h-8 w-8"
                value={selectedColor}
                onChange={(e) => {
                  setSelectedColor(e.target.value);
                }}
              />
              <input
                type="text"
                className="bg-secondary py-2 px-4 rounded-[8px] text-sm capitalize w-40"
                placeholder={selectedName}
                onChange={(e) => {
                  setSelectedName(e.target.value);
                }}
              />
            </div>

            <Trash color="#EF0707" onClick={() => setNewCategory(false)} />
          </div>
        )}
        {categories.map((item) => {
          if (item.categoryType === selectedCategoryType) {
            return (
              <div
                className="w-full flex justify-between px-6 py-2 rounded-[8px]"
                key={item.id}
                style={{ border: "1px solid" + item.hexCode }}
              >
                <h1>{item.name}</h1>
                <Trash
                  color="#EF0707"
                  onClick={() => {
                    {
                      /* Popup logic & lifting state-up for PopUp to use it */
                    }
                    setDeletePopUp(true);
                    setDeleteId(item.id);
                  }}
                />
              </div>
            );
          }
        })}
      </div>
      <DeletePopUp
        onClick={() => {
          if (deleteId) {
            DeleteCategory(deleteId);
            setDeletePopUp(false);
          }
        }}
        isOpen={deletePopUp}
        setOpen={setDeletePopUp}
      />
    </div>
  );
}
