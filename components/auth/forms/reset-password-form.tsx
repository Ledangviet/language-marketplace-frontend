"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useResetPassword } from "@/features/auth/hooks/useAuth";

interface ResetPasswordFormProps {
  email: string;
  code: string;
  onSuccess: () => void;
}

export function ResetPasswordForm({
  email,
  code,
  onSuccess,
}: ResetPasswordFormProps) {
  const t = useTranslations("auth.resetPassword");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const resetPasswordMutation = useResetPassword();

  const passwordMismatch =
    confirmPassword.length > 0 &&
    password !== confirmPassword;

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (passwordMismatch) return;

    setIsSubmitting(true);

    try {

      await resetPasswordMutation.mutateAsync({
        email,
        code,
        password,
        confirmPassword,
      });

      onSuccess();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 p-4"
    >
      <div className="space-y-2">
        <Label htmlFor="password">
          {t("newPassword")}
        </Label>

        <div className="relative">
          <Input
            id="password"
            type={
              showPassword ? "text" : "password"
            }
            value={password}
            placeholder={t(
              "newPasswordPlaceholder"
            )}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="pr-10"
          />

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
            onClick={() =>
              setShowPassword((prev) => !prev)
            }
          >
            {showPassword ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword">
          {t("confirmPassword")}
        </Label>

        <div className="relative">
          <Input
            id="confirmPassword"
            type={
              showConfirmPassword
                ? "text"
                : "password"
            }
            value={confirmPassword}
            placeholder={t(
              "confirmPasswordPlaceholder"
            )}
            onChange={(e) =>
              setConfirmPassword(
                e.target.value
              )
            }
            className={
              passwordMismatch
                ? "border-destructive pr-10"
                : "pr-10"
            }
          />

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
            onClick={() =>
              setShowConfirmPassword(
                (prev) => !prev
              )
            }
          >
            {showConfirmPassword ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </Button>
        </div>

        {passwordMismatch && (
          <p className="text-sm text-destructive">
            {t("passwordMismatch")}
          </p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={
          isSubmitting ||
          !password ||
          !confirmPassword ||
          passwordMismatch
        }
      >
        {isSubmitting
          ? t("resetting")
          : t("submit")}
      </Button>
    </form>
  );
}