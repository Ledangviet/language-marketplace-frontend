"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { useRegister } from "@/features/auth/hooks/useAuth";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function RegisterForm() {
  const t = useTranslations("auth.register");

  const registerMutation = useRegister();

  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [touched, setTouched] = useState({
    userName: false,
    email: false,
    password: false,
  });

  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const isValidUserName =
    userName.trim().length > 0;

  const isValidEmail =
    emailRegex.test(email.trim());

  const isValidPassword =
    password.trim().length > 0;

  const showUserNameError =
    touched.userName && !isValidUserName;

  const showEmailError =
    touched.email && !isValidEmail;

  const showPasswordError =
    touched.password && !isValidPassword;

  function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setTouched({
      userName: true,
      email: true,
      password: true,
    });

    if (
      !isValidUserName ||
      !isValidEmail ||
      !isValidPassword
    ) {
      return;
    }

    registerMutation.mutate({
      userName: userName.trim(),
      email: email.trim(),
      password,
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
      noValidate
    >
      <div className="space-y-2">
        <Label htmlFor="userName">
          {t("userName")}
        </Label>

        <Input
          id="userName"
          autoComplete="username"
          value={userName}
          onChange={(e) =>
            setUserName(e.target.value)
          }
          onBlur={() =>
            setTouched((prev) => ({
              ...prev,
              userName: true,
            }))
          }
          aria-invalid={showUserNameError}
          placeholder={t("userNamePlaceholder")}
          className={
            showUserNameError
              ? "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
              : ""
          }
        />

        {showUserNameError && (
          <p className="text-sm text-destructive">
            {t("userNameRequired")}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">
          {t("email")}
        </Label>

        <Input
          id="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          onBlur={() =>
            setTouched((prev) => ({
              ...prev,
              email: true,
            }))
          }
          aria-invalid={showEmailError}
          placeholder={t("emailPlaceholder")}
          className={
            showEmailError
              ? "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
              : ""
          }
        />

        {showEmailError && (
          <p className="text-sm text-destructive">
            {t("invalidEmail")}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">
          {t("password")}
        </Label>

        <Input
          id="password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          onBlur={() =>
            setTouched((prev) => ({
              ...prev,
              password: true,
            }))
          }
          aria-invalid={showPasswordError}
          placeholder={t("passwordPlaceholder")}
          className={
            showPasswordError
              ? "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
              : ""
          }
        />

        {showPasswordError && (
          <p className="text-sm text-destructive">
            {t("passwordRequired")}
          </p>
        )}
      </div>

      <Button
        className="w-full"
        disabled={registerMutation.isPending}
        type="submit"
      >
        {registerMutation.isPending
          ? "Loading..."
          : t("submit")}
      </Button>
    </form>
  );
}