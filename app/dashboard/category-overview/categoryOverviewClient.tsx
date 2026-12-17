"use client";

type categoryDetails = {
  categoryName: string;
  categorySpentAmount: number;
  userCurrencyId: string;
  hexCode: string;
};

import { ChevronLeft, ChevronDown } from "lucide-react";
import Link from "next/link";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { useState } from "react";

import { useRouter } from "next/navigation";

export default function CategoryOverviewClient({
  categoryDetails,
}: {
  categoryDetails: categoryDetails[];
}) {
  const router = useRouter();

  const Periods: { name: string; days: number }[] = [
    { name: "Last Month", days: 30 },
    { name: "Last Three Months", days: 90 },
    { name: "Last Six Months", days: 180 },
    { name: "Last Year", days: 365 },
  ];

  const [selectedPeriod, setSelectedPeriod] = useState("Last Month");

  return (
    <div className="w-full px-5 pt-5 flex flex-col gap-4">
      <Link href="/dashboard">
        <div className="flex items-center gap-4 text-accent2">
          <ChevronLeft width={50} height={50} />
          <h1 className="text-2xl font-medium">Category Overview</h1>
        </div>
      </Link>
      <Combobox
        items={Periods.map((item) => {
          return item.name;
        })}
        onValueChange={(newValue: string | null) => {
          if (!newValue) {
            newValue = selectedPeriod;
          }
          setSelectedPeriod(newValue);

          Periods.map((item) => {
            if (item.name === newValue) {
              router.replace(
                `/dashboard/category-overview?period=${item.days}`,
              );
            }
          });
        }}
      >
        <ComboboxInput
          className="border-none text-accent2! bg-secondary!"
          value={selectedPeriod}
        />

        <ComboboxContent className="bg-secondary! text-accent2!">
          <ComboboxList>
            {Periods.map((item, index) => {
              return (
                <ComboboxItem key={index} value={item.name}>
                  {item.name}
                </ComboboxItem>
              );
            })}
          </ComboboxList>

          <ComboboxEmpty>No period was found.</ComboboxEmpty>
        </ComboboxContent>
      </Combobox>
      <div className="flex flex-col gap-5 w-full">
        {categoryDetails.length === 0 ? (
          <div className="flex flex-col items-center gap-4 p-4 py-16 bg-secondary rounded-[16px] text-accent2">
            <h1 className="text-accent2 text-center">
              Hmm... Seems a little bit empty, right?
            </h1>
            <Link
              href="/dashboard/submit-transaction"
              className="bg-secondary border border-accent1 px-4 py-3 rounded-[12px] text-accent1 w-min text-nowrap"
            >
              SUBMIT TRANSACTION
            </Link>
          </div>
        ) : (
          categoryDetails.map((element, index) => {
            return (
              <div
                className={`flex pl-7 rounded-[10px] uppercase relative h-37.5 items-center`}
                style={{ backgroundColor: element.hexCode }}
                key={index}
              >
                <div className="w-1 h-full bg-primary" />
                <div className="w-full  text-accent2  pt-5 pb-7  ">
                  <div className="flex flex-col items-center">
                    <div className="flex flex-col gap-7">
                      <h1 className="font-bold text-xl">
                        {element.categoryName}
                      </h1>
                      <div className="flex flex-col gap-1 items-left w-max">
                        <h1 className="font-bold text-3xl">
                          {Number(element.categorySpentAmount).toLocaleString(
                            "de-DE",
                          )}{" "}
                          {element.userCurrencyId}
                        </h1>
                        <h2 className="text-xs">1,4% MORE THAN LAST MONTH</h2>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
