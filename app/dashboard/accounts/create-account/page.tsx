"use server";

import { LoadCurrencies } from "@/lib/app/currency";
import CreateAccountClient from "./createAccountClient";
import { GetSession } from "@/lib/auth/session";
import { redirect } from "next/navigation";

export default async function CreateAccount() {
  const currencies = await LoadCurrencies();

  const userId = await GetSession();

  if (!userId) {
    redirect("/login");
  }

  return <CreateAccountClient Currencies={currencies} userId={userId} />;
}
