"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";

type Transaction = {
  transactionid: number;
  transactionname: string;
  accountname: string;
  amount: number;
  createdat: Date;
  currencyId: string;
};

export default function TransactionsClient({
  Transactions,
}: {
  Transactions: Transaction[];
}) {
  const Months = Transactions.map((transaction) => {
    return transaction.createdat.toLocaleString("en-EN", { month: "long" });
  });

  const uniqueMonths = [...new Set(Months)];
  console.log(uniqueMonths);

  return (
    <div className="flex flex-col px-5 py-6 mx-auto gap-4">
      {/* Recurring Transactions Section */}
      <div className="flex flex-col gap-4">
        {/* Recurring Transactions Switch */}
        <div className="flex gap-1 text-accent2 items-center">
          <h1 className="text-xl font-medium">Recurring Transactions</h1>
          <ChevronDown />
        </div>
        {/* COMING SOON IN v2.0 */}
        <div className="w-full flex items-center justify-center py-16 bg-secondary rounded-[16px]">
          <h1 className="opacity-50 text-accent2 font-light text-xl">
            COMING SOON...
          </h1>
        </div>
      </div>
      {/* Previous Transactions Section */}
      <div className="flex flex-col gap-4">
        {/* Previous Transaction Switch */}
        <div className="flex gap-1 items-center text-accent2">
          <h1 className="text-xl">Previous Transactions</h1>
          <ChevronDown />
        </div>
        {/* Previous Transactions */}
        <div className="flex flex-col gap-4">
          {uniqueMonths.map((month) => (
            <div className="flex flex-col gap-2" key={month}>
              <h1 className="font-medium opacity-50 text-accent2 ml-2">
                {month}
              </h1>
              {/* Transactions for that particular month*/}
              {Transactions.map((transaction) => {
                if (
                  month ===
                  transaction.createdat.toLocaleString("en-EN", {
                    month: "long",
                  })
                ) {
                  return (
                    <Link
                      href={`/dashboard/transactions/${transaction.transactionid}`}
                      className="flex p-4 gap-4 bg-secondary rounded-[16px] items-center"
                      key={transaction.transactionid}
                    >
                      {/* Yellow Box for Date */}
                      <div className="flex flex-col items-center justify-center w-20 h-20 text-primary font-medium bg-[#FFD900] rounded-[16px] ">
                        <h1 className="text-3xl">
                          {transaction.createdat.toLocaleString("en-EN", {
                            day: "2-digit",
                          })}
                        </h1>
                        <h1 className="text-xl">
                          {transaction.createdat.toLocaleString("en-EN", {
                            month: "short",
                          })}
                        </h1>
                      </div>
                      {/* Transaction Info */}
                      <div className="flex flex-col gap-1 text-accent2 capitalize font-medium text-xl">
                        <h1>{transaction.transactionname}</h1>
                        <h1>
                          {Number(transaction.amount).toLocaleString("de-DE", {
                            minimumFractionDigits: 2,
                          })}
                        </h1>
                        <h1 className="text-base">{transaction.accountname}</h1>
                      </div>
                    </Link>
                  );
                }
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
