"use client";

import { useEffect, useState } from "react";

import { AuthCard } from "./auth-card";
import { VerifyCode } from "./forms/verify-code-form";
import { ResetPasswordForm } from "./forms/reset-password-form";
import { ForgotPasswordForm } from "./forms/forgot-password-form";
import { useVerifyCode } from "@/features/auth/hooks/useAuth";
import { ForgotPasswordResponse } from "@/features/auth/types";

const RESEND_COOLDOWN = 60;

type ForgotPasswordStep =
  | "forgot"
  | "verify"
  | "reset";

export function ForgotPasswordCard() {
  const [step, setStep] =
    useState<ForgotPasswordStep>("forgot");

  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");

  const [resendIn, setResendIn] =
    useState(RESEND_COOLDOWN);

  const verifyMutation = useVerifyCode();

  useEffect(() => {
    if (step !== "verify") return;
    if (resendIn <= 0) return;

    const timer = setTimeout(() => {
      setResendIn((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [step, resendIn]);

  function handleForgotSuccess(email: string) {
    setEmail(email);
    setResendIn(RESEND_COOLDOWN);
    setStep("verify");
  }

  function handleVerifySuccess(
  response: ForgotPasswordResponse
) {
  if (!response.success || !response.code) return;

  setCode(response.code);
  setStep("reset");
}

  function handleResetSuccess() {
    // TODO:
    // router.push("/login");
  }

  function handleResend() {
    if (resendIn > 0) return;

    // resendMutation.mutate(
    //   { email },
    //   {
    //     onSuccess: () => {
    //       setResendIn(RESEND_COOLDOWN);
    //     },
    //   }
    // );

    setResendIn(RESEND_COOLDOWN);
  }

  return (
    <AuthCard>
      {step === "forgot" && (
        <ForgotPasswordForm
          onSuccess={handleForgotSuccess}
        />
      )}

      {step === "verify" && (
        <VerifyCode
          email={email}
          onSubmit={(code: string) => {
            verifyMutation.mutate(
              { email, code },
              {
                onSuccess: handleVerifySuccess,
              }
            );
          }}
          onResend={handleResend}
          isSubmitting={false}
          isResending={false}
        />
      )}

      {step === "reset" && (
        <ResetPasswordForm
          email={email}
          onSuccess={handleResetSuccess}
          code={code}
        />
      )}
    </AuthCard>
  );
}