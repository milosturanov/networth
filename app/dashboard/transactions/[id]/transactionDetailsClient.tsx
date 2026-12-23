"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";

type TransactionDetails = {
  transactionid: number;
  transactionname: string;
  createdat: Date;
  accountid: number;
  accountname: string;
  categoryname: string;
  amount: number;
  currencyId: string;
  description: string;
  categoryType: string;
};

export default function TransactionDetailsClient({
  transactionDetails,
}: {
  transactionDetails: TransactionDetails;
}) {
  return (
    <div className="flex flex-col gap-8 h-screen">
      <Link
        href="/dashboard/transactions"
        className="grid grid-cols-[1fr_auto_1fr] bg-secondary text-accent2 px-4 py-2 items-center"
      >
        <ArrowLeft strokeWidth={3} />
        <h1 className="text-sm font-semibold">Transaction Details</h1>
        <div></div>
      </Link>
      <div className="flex flex-col justify-between px-6 pb-6 h-full">
        {/* Transaction Info Boxes */}
        <div className="flex flex-col gap-3 text-accent2 capitalize">
          {/* Transaction Name */}
          <div className="flex flex-col gap-1">
            <h1 className="text-xs opacity-50">Transaction Name</h1>
            <h1 className="text-sm bg-secondary w-min transaction-details-box-style font-semibold">
              {transactionDetails.transactionname}
            </h1>
          </div>
          {/* Transaction Category */}
          <div className="flex flex-col gap-1">
            <h1 className="text-xs opacity-50">Category</h1>
            <h1 className="text-sm bg-secondary w-min transaction-details-box-style font-semibold">
              {transactionDetails.categoryname}
            </h1>
          </div>
          {/* Transaction Date */}
          <div className="flex flex-col gap-1">
            <h1 className="text-xs opacity-50">Date</h1>
            <h1 className="text-sm bg-secondary w-min transaction-details-box-style font-semibold">
              {transactionDetails.createdat.toLocaleDateString("en-GB")}
            </h1>
          </div>
          {/* Account Name & Amount Wrapper */}
          <div className="flex gap-4">
            {/* Account Name */}
            <div className="flex flex-col gap-1">
              <h1 className="text-xs opacity-50">Account Name</h1>
              <h1 className="text-sm bg-secondary w-min transaction-details-box-style font-semibold">
                {transactionDetails.accountname}
              </h1>
            </div>
            {/* Amount */}
            <div className="flex flex-col gap-1">
              <h1 className="text-xs opacity-50">Amount</h1>
              <h1
                className="text-sm bg-secondary w-min transaction-details-box-style font-semibold lowercase text-nowrap"
                style={{
                  color:
                    transactionDetails.categoryType === "INC"
                      ? "var(--color-constructive)"
                      : "var(--color-destructive)",
                }}
              >
                {Number(transactionDetails.amount).toLocaleString("de-DE", {
                  maximumFractionDigits: 2,
                  minimumFractionDigits: 2,
                }) +
                  " " +
                  transactionDetails.currencyId}
              </h1>
            </div>
          </div>
          {/* Description */}
          <div className="flex flex-col gap-1">
            <h1 className="text-xs opacity-50">Description</h1>
            <h1 className="text-sm bg-secondary w-min transaction-details-box-style font-semibold lowercase min-h-15 ">
              <span className="opacity-50 font-light text-nowrap pr-16">
                {transactionDetails.description
                  ? transactionDetails.description
                  : "no description."}
              </span>
            </h1>
          </div>
        </div>
        <div className="w-full flex justify-end">
          <button
            className="text-medium text-sm p-2 bg-destructive text-accent2 w-min text-nowrap
         rounded-[8px]"
          >
            Delete Transaction
          </button>
        </div>
      </div>
    </div>
  );
}
