"use client";

import { useTranslations } from "next-intl";

import {
  AuthCard,
  AuthCardContent,
  AuthCardHeader,
} from "./auth-card";

import { RegisterForm } from "./forms/register-form";

export function RegisterCard() {
  const t = useTranslations("auth.register");

  return (
    <AuthCard>
      <AuthCardHeader
        title={t("title")}
        description={t("description")}
      />

      <AuthCardContent>
        <RegisterForm />
      </AuthCardContent>
    </AuthCard>
  );
}