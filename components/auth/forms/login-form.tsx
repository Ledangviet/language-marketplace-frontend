"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { useLogin } from "@/features/auth/hooks/useAuth";
import { Link } from "@/i18n/navigation";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const t = useTranslations("auth.login");

  const loginMutation = useLogin();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Added
  const [touched, setTouched] = useState({
    email: false,
    password: false,
  });

  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const isValidEmail = emailRegex.test(email.trim());
  const isValidPassword = password.trim().length > 0;

  const showEmailError =
    touched.email && !isValidEmail;

  const showPasswordError =
    touched.password && !isValidPassword;

  function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    // Mark all fields as touched
    setTouched({
      email: true,
      password: true,
    });

    if (!isValidEmail || !isValidPassword) {
      return;
    }

    loginMutation.mutate({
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
        <Label htmlFor="email">
          {t("email")}
        </Label>

        <Input
          id="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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
          autoComplete="current-password"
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

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Checkbox id="remember" />

          <Label htmlFor="remember">
            {t("rememberMe")}
          </Label>
        </div>

        <Button
          variant="link"
          type="button"
          className="p-0"
        >
          <Link href="/forgot-password">
            {t("forgotPassword")}
          </Link>
        </Button>
      </div>

      <Button
        className="w-full"
        disabled={loginMutation.isPending}
        type="submit"
      >
        {loginMutation.isPending
          ? "Loading..."
          : t("submit")}
      </Button>
    </form>
  );
}