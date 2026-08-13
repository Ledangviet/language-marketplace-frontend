"use client";

import { useTranslations } from "next-intl";

import {
  AuthCard,
  AuthCardContent,
  AuthCardHeader,
} from "./auth-card";

import { LoginForm } from "./forms/login-form";

export function LoginCard() {
  const t = useTranslations("auth.login");

  return (
    <AuthCard>
      <AuthCardHeader
        title={t("title")}
        description={t("description")}
      />

      <AuthCardContent>
        <LoginForm />
      </AuthCardContent>
    </AuthCard>
  );
}