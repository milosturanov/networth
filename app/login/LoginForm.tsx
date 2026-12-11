"use client";

import { Button, Input } from "@base-ui/react";
import { Login } from "@/lib/auth/auth";
import { useState } from "react";
import Link from "next/link";

export default function LoginForm() {
  const [Username, setUsername] = useState("");
  const [Password, setPassword] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  const [invalidForm, setInvalidForm] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-10">
      <h1 className="text-accent1 text-3xl font-bold">NETWORTH</h1>
      <form
        className="flex flex-col items-center gap-2"
        onSubmit={async (e) => {
          e.preventDefault();
          setIsLoading(true);

          if (Password === "" || Username === "") {
            setInvalidForm(true);
          } else {
            setInvalidForm(false);
            await Login(Username, Password);
          }
          setIsLoading(false);
        }}
      >
        <div className="flex flex-col">
          <Input
            placeholder="Username"
            className="rounded-[8px] text-accent2 py-2 bg-secondary px-4"
            value={Username}
            onChange={(e) => {
              setUsername(e.target.value);
            }}
          />
          {invalidForm && Username === "" && (
            <p className="text-destructive">Please enter your username</p>
          )}
        </div>
        <div className="flex flex-col">
          <Input
            value={Password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            placeholder="Password"
            type="password"
            className="rounded-[8px] text-accent2 py-2 bg-secondary px-4"
          />
          {invalidForm && Password === "" && (
            <p className="text-destructive">Please enter your password</p>
          )}
        </div>

        <Link
          href="/signup"
          className="w-full text-left underline text-accent1 text-xs"
        >
          No account? Sign Up
        </Link>
        <Button
          className="bg-accent1 text-secondary w-min text-nowrap px-5 py-2 rounded-sm"
          type="submit"
          disabled={isLoading}
        >
          Login
        </Button>
      </form>
    </div>
  );
}
