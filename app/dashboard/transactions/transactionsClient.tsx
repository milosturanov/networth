"use client";

import { ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";

type Transaction = {
  transactionid: number;
  transactionname: string;
  accountname: string;
  amount: number;
  createdat: Date;
  currencyId: string;
  categoryName: string;
  categoryType: string;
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
    <div className="flex flex-col px-5 py-6 mx-auto gap-12">
      {/* Recurring Transactions Section */}
      <div className="flex flex-col gap-12">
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
          {uniqueMonths.length === 0 ? (
            <div className="flex flex-col items-center gap-4 p-4 py-16 bg-secondary rounded-[16px] text-accent2">
              <h1 className="text-accent2 text-center">
                Hmm... Seems like you have no transactions?
              </h1>
              <Link
                href="/dashboard/submit-transaction"
                className="bg-secondary border border-accent1 px-4 py-3 rounded-[12px] text-accent1 w-min text-nowrap"
              >
                SUBMIT TRANSACTION
              </Link>
            </div>
          ) : (
            uniqueMonths.map((month) => (
              <div className="flex flex-col gap-4" key={month}>
                <h1 className="font-medium opacity-50 text-accent2 ml-2">
                  {month}
                </h1>
                {/* Transactions for that particular month*/}
                <div className="flex flex-col gap-4">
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
                          className="flex flex-col gap-3 p-3 bg-secondary rounded-[12px]"
                          key={transaction.transactionid}
                        >
                          {/* Transaction Name, Amount & Date */}
                          <div className="flex w-full justify-between font-medium text-accent2 capitalize">
                            {/* Transaction Name & Amount */}
                            <div>
                              <h1 className="text-xl">
                                {transaction.transactionname}
                              </h1>
                              <h1
                                style={{
                                  color:
                                    transaction.categoryType === "INC"
                                      ? "#11DD11"
                                      : "#FF00000",
                                }}
                              >
                                {Number(transaction.amount).toLocaleString(
                                  "de-DE",
                                  {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                  },
                                )}
                                <span className="text-xs lowercase">
                                  {" " + transaction.currencyId}
                                </span>
                              </h1>
                            </div>
                            <h1 className="text-[#FFCC00] text-sm">
                              {transaction.createdat.toLocaleDateString(
                                "en-EN",
                              )}
                            </h1>
                          </div>
                          {/* Transaction Category, Account & SEE MORE INFO BTN  */}
                          <div className="flex text-accent2 opacity-50 text-xs justify-between items-end">
                            <div className="flex flex-col">
                              <h1>{transaction.categoryName}</h1>
                              <h1>{transaction.accountname}</h1>
                            </div>
                            <h1 className="flex items-center">
                              SEE MORE INFO <ChevronRight width={15} />
                            </h1>
                          </div>
                        </Link>
                      );
                    }
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
