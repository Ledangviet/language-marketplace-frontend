import * as React from "react";

import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

type AuthCardProps = React.ComponentProps<typeof Card>

export function AuthCard({
  className,
  children,
  ...props
}: AuthCardProps) {
  return (
    <Card
      className={cn(
        "w-full max-w-md border shadow-sm",
        className
      )}
      {...props}
    >
      {children}
    </Card>
  );
}

interface AuthCardHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}

export function AuthCardHeader({
  title,
  description,
  className,
}: AuthCardHeaderProps) {
  return (
    <CardHeader
      className={cn(
        "space-y-2 text-center",
        className
      )}
    >
      <h1 className="text-2xl font-semibold tracking-tight">
        {title}
      </h1>

      {description && (
        <p className="text-sm text-muted-foreground">
          {description}
        </p>
      )}
    </CardHeader>
  );
}

export function AuthCardContent({
  className,
  ...props
}: React.ComponentProps<typeof CardContent>) {
  return (
    <CardContent
      className={cn(className)}
      {...props}
    />
  );
}