"use server";

import { pool } from "../db";
import { AccountRebalance } from "./account";
import { redirect } from "next/navigation";

export async function SubmitTransaction(
  name: string,
  userId: number,
  categoryId: number,
  accountId: number,
  amount: number,
  description: string | null,
) {
  const result = await pool.query(
    "INSERT INTO Transaction(name,userId,categoryId,accountId,amount,description) VALUES($1,$2,$3,$4,$5,$6)",
    [name, userId, categoryId, accountId, amount, description],
  );
  await AccountRebalance(accountId);

  return result.rows[0];
}

export async function LoadTransactions(userId: number) {
  const result = await pool.query(
    `
    SELECT 
    T.id as TransactionId,
    T.Name as TransactionName,
    T.CreatedAt as CreatedAt,
    A.Name as AccountName,
    T.Amount as Amount,
    A.CurrencyId as "currencyId",
    C.name as "categoryName",
    C.CategoryType as "categoryType"
    FROM Transaction T JOIN
    Account A ON T.accountId = A.id
    JOIN Category C ON C.id = T.categoryId
    WHERE T.userId = $1
    ORDER BY CreatedAt desc`,
    [userId],
  );

  return result.rows;
}

export async function LoadTransactionDetails(transactionId: number) {
  const result = await pool.query(
    `
    SELECT 
      T.id as TransactionId,
      T.Name as TransactionName,
      T.CreatedAt as CreatedAt,
      A.id as AccountId,
      A.currencyId as "currencyId",
      A.Name as AccountName,
	    C.Name as CategoryName,
      T.Amount as Amount
    FROM Transaction T JOIN
    Account A ON T.accountId = A.id 
	  JOIN Category C ON T.CategoryId = C.id
    WHERE T.id = $1
  `,
    [transactionId],
  );

  return result.rows[0];
}

export async function DeleteTransaction(
  transactionId: number,
  accountId: number,
) {
  await pool.query(
    `
      DELETE FROM Transaction
	    WHERE id = $1
    `,
    [transactionId],
  );

  await AccountRebalance(accountId);

  redirect("/dashboard/transactions");
}

export async function GetTransactionsByAccountId(accountId: number) {
  const result = await pool.query(
    `
    SELECT 
      T.id,
      T.name,
      T.createdAt as "createdAt",
      T.amount,
      C.categoryType as "categoryType",
      (SELECT currencyId FROM Account WHERE id = $1) as "currencyId"
    FROM Transaction T 
    JOIN Category C ON T.categoryId = C.id
    WHERE T.accountId = $1
    ORDER BY T.CreatedAt desc
  `,
    [accountId],
  );

  return result.rows;
}
