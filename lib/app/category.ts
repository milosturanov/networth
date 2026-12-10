"use server";

import { revalidatePath } from "next/cache";
import { pool } from "../db";

export async function LoadCategories(userId: number) {
  const result = await pool.query(
    `
    SELECT 
      id,
      name,
      hexcode as "hexCode",
      categorytype as "categoryType"
    FROM Category
    WHERE userId = $1
    `,
    [userId],
  );

  return result.rows;
}

export async function CreateCategory(
  name: string,
  hexcode: string,
  categorytype: string,
  userId: number,
) {
  await pool.query(
    `
    INSERT INTO 
    Category(name,hexcode,categorytype,userId)
    VALUES($1,$2,$3,$4)
    `,
    [name, hexcode, categorytype, userId],
  );

  revalidatePath("/dashboard/profile/manage-categories");
}

export async function DeleteCategory(id: number) {
  await pool.query(
    `
    DELETE FROM Category
    WHERE id = $1  
    
  `,
    [id],
  );

  revalidatePath("/dashboard/profile/manage-categories");
}

export async function LoadCategoryOverview(userId: number, period: number) {
  const result = await pool.query(
    `
    SELECT 
	    C.Name as "categoryName",
	    sum(Round(T.amount * (SELECT Rate from ExchangeRate WHERE secondCurrencyId = (SELECT currencyId FROM Users WHERE id = $1) AND firstCurrencyId = A.currencyId),2)) as "categorySpentAmount",
	    (SELECT CurrencyId FROM USERS WHERE id = $1) as "userCurrencyId",
      C.hexCode as "hexCode"
    FROM Transaction T
    JOIN Account A ON T.accountId = A.id
    JOIN Category C ON T.CategoryId = C.id
    WHERE T.userid = $1 AND T.CreatedAt < CURRENT_TIMESTAMP AND (CURRENT_DATE - T.CreatedAt::DATE) < $2
    GROUP BY C.id
    `,
    [userId, period],
  );

  try {
    return result.rows;
  } catch {
    return false;
  }
}
