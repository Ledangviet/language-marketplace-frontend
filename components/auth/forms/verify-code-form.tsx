"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

interface VerifyCodeProps {
  email: string;
  onSubmit: (code: string) => void;
  onResend?: () => void;
  isSubmitting?: boolean;
  isResending?: boolean;
}

export function VerifyCode({
  email,
  onSubmit,
  onResend,
  isSubmitting = false,
  isResending = false,
}: VerifyCodeProps) {
  const t = useTranslations("auth.forgotPassword");
  const [code, setCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (code.length !== 6) return;

    onSubmit(code);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 p-5"
    >
      <div className="rounded-lg border bg-muted/40 p-4 text-center">
        <p className="text-sm text-muted-foreground">
          {t("mailSentTo")}
        </p>

        <p className="mt-1 break-all font-medium">
          {email}
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-center text-sm font-medium">
          {t("enterVerificationCode")}
        </p>

        <div className="flex justify-center">
          <InputOTP
            maxLength={6}
            value={code}
            onChange={setCode}
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          {t("codeExpire")}
        </p>
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={code.length !== 6 || isSubmitting}
      >
        {isSubmitting
          ? t("verifying")
          : t("verify")}
      </Button>

      <Button
        type="button"
        className="w-full"
        variant="outline"
        onClick={onResend}
        disabled={isResending}
      >
        {isResending
          ? t("resending")
          : t("resend")}
      </Button>

      <Button
        variant="ghost"
        className="w-full"
      >
        <Link href="/login">
          {t("backToLogin")}
        </Link>
      </Button>
    </form>
  );
}