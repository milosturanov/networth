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

  const [wrongPasswordPopUp, setWrongPasswordPopUp] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-10 relative">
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
            const result = await Login(Username, Password);

            if (result === "403") {
              setWrongPasswordPopUp(true);
            }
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
      {wrongPasswordPopUp && (
        <div className="absolute w-full h-full flex items-center justify-center">
          <div className="flex flex-col bg-secondary w-min p-8 rounded-[12px] text-accent2 gap-12 items-center text-center">
            <div className="flex flex-col gap-1">
              <h1 className="text-xl text-nowrap text-destructive">
                WRONG PASSWORD
              </h1>
              <p>Seems like you entered wrong password, maybe try again?</p>
            </div>

            <button
              className="px-3 py-2 border border-accent1 rounded-[8px]"
              onClick={() => {
                setWrongPasswordPopUp(false);
              }}
            >
              TRY AGAIN
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
