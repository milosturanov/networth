"use client";

import { MoreVertical } from "lucide-react";
import CurrencyCombobox from "@/components/custom/currencyCombobox";
import { Currency } from "@/lib/types";
import { useState } from "react";
import { CreateNewAccount } from "@/lib/app/account";
import { redirect } from "next/navigation";
import Link from "next/link";

export default function CreateAccountClient({
  Currencies,
  userId,
}: {
  Currencies: Currency[];
  userId: number;
}) {
  const [selectedName, setSelectedName] = useState("Bali Trip 2027");
  const [selectedCurrency, setSelectedCurrency] = useState<string | null>("");
  const [selectedBackgroundColor, setSelectedBackgroundColor] =
    useState("#CF7D1F");

  const [showError, setShowError] = useState(false);

  return (
    <div className="flex flex-col px-5 py-6 w-full h-screen justify-between">
      {/* Wrapper for Account Showcase and Inputs */}

      {/* New Account Presentation */}
      <div
        className="w-full flex flex-col p-4 text-accent2 gap-6 rounded-[16px] relative overflow-clip mb-4"
        style={{ background: selectedBackgroundColor }}
      >
        <h1 className="uppercase font-semibold text-xl">{selectedName}</h1>
        {/* Account Balance in Both Currencies */}
        <div className="flex flex-col">
          <h2 className="-mb-1 font-semibold opacity-50">
            117.456
            <span className="text-xs">,31 RSD</span>
          </h2>
          <h1 className="text-3xl font-semibold">
            117.456
            <span className="text-base">,31 RSD</span>
          </h1>
        </div>
        {/* Three Dots for More Options */}
        <div className="w-full flex justify-end items-center">
          <MoreVertical />
        </div>
        {/* Decoration */}
        <div className="absolute w-12.5 h-12.5 bg-accent2 rounded-full top-7 -right-5" />
      </div>
      <form
        className="flex flex-col h-full justify-between"
        onSubmit={async (e) => {
          e.preventDefault();

          if (
            selectedName === "" ||
            selectedCurrency === "" ||
            selectedBackgroundColor === ""
          ) {
            setShowError(true);
          } else {
            setShowError(false);
            const { id } = await CreateNewAccount(
              userId,
              selectedName,
              selectedCurrency!,
              selectedBackgroundColor,
            );
            redirect(`/dashboard/accounts/${id}`);
          }
        }}
      >
        {/* Inputs */}
        <div className="flex flex-col gap-3">
          {/* Account Name Label & Input */}
          <div className="w-full flex flex-col gap-2">
            <h1 className="text-sm text-accent2">Account Name</h1>
            <input
              onChange={(e) => setSelectedName(e.target.value)}
              type="text"
              className="bg-secondary w-full rounded-[12px] p-2 text-accent2"
              placeholder="ex. Bali trip 2027"
            />
            {showError && selectedName === "" && (
              <h1 className="text-destructive! text-sm">
                You can't leave Account Name Blank
              </h1>
            )}
          </div>
          {/* Currency & Background Color Wrapper */}
          <div className="flex gap-8">
            {/* Currency Label & Input */}
            <div className="flex flex-col gap-2">
              <h1 className="text-sm">Currency</h1>
              <CurrencyCombobox
                currencies={Currencies}
                onValueChange={setSelectedCurrency}
                placeholder="RSD"
                className="w-33 h-10"
              />
              {showError && selectedCurrency === "" && (
                <h1 className="text-destructive! text-sm">
                  Please select currency
                </h1>
              )}
            </div>
            {/* Background Color Label & Input*/}
            <div className="flex flex-col gap-2">
              <h1 className="text-sm">Background Color</h1>
              <div className="flex gap-3 items-center">
                <input
                  type="color"
                  className="w-14.5 h-10 p-1 bg-secondary border-none rounded-[8px]"
                  defaultValue={selectedBackgroundColor}
                  onChange={(e) => {
                    setSelectedBackgroundColor(e.target.value);
                  }}
                />
                <h1
                  style={{ color: selectedBackgroundColor }}
                  className="text-sm uppercase"
                >
                  {selectedBackgroundColor}
                </h1>
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 justify-end">
          <Link
            className="px-4 py-2 rounded-[12px] text-accent2 border border-secondary"
            href="/dashboard/accounts"
          >
            CANCEL
          </Link>
          <button
            type="submit"
            className="px-4 py-2 rounded-[12px] text-accent2 bg-linear-to-r from-[#314755] via-[#26A0DA] to-[#314755]"
          >
            CREATE
          </button>
        </div>
      </form>
    </div>
  );
}
