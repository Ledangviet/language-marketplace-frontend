"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { useForgotPassword } from "@/features/auth/hooks/useAuth";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ForgotPasswordFormProps {
  onSuccess: (email: string) => void;
}

export function ForgotPasswordForm({
  onSuccess,
}: ForgotPasswordFormProps) {
  const t = useTranslations("auth.forgotPassword");

  const forgotPasswordMutation = useForgotPassword();

  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);

  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const isValidEmail = emailRegex.test(email.trim());
  const showError = touched && !isValidEmail;

  function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setTouched(true);

    if (!isValidEmail) return;

    forgotPasswordMutation.mutate(
      { email: email.trim() },
      {
        onSuccess: () => {
          onSuccess(email.trim());
        },
      }
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
      noValidate
    >
      <div className="space-y-2 p-5">
        <Input
          id="email"
          type="email"
          autoComplete="email"
          value={email}
          placeholder={t("emailPlaceholder")}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched(true)}
          aria-invalid={showError}
          className={`
            h-11
            rounded-lg
            bg-background
            transition-all
            duration-200
            placeholder:text-muted-foreground/70
            focus-visible:ring-2
            ${
              showError
                ? "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
                : "border-muted focus-visible:border-primary focus-visible:ring-primary/20"
            }
          `}
        />

        {showError && (
          <p className="text-sm text-destructive">
            {t("invalidEmail")}
          </p>
        )}

        <Button
          type="submit"
          className="
            h-11
            w-full
            rounded-lg
            font-medium
            transition-all
            duration-200
            hover:shadow-md
            active:scale-[0.98]
          "
          disabled={forgotPasswordMutation.isPending}
        >
          {forgotPasswordMutation.isPending
            ? t("sending")
            : t("submit")}
        </Button>
      </div>
    </form>
  );
}