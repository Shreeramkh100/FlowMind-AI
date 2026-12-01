import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import AuthNavigation from "./AuthNavigation";

interface AuthContentProps {
  activeTab?: "login" | "register";
  title: string;
  description: string;
  children: ReactNode;
  backHref?: string;
  backLabel?: string;
}

export default function AuthContent({
  activeTab,
  title,
  description,
  children,
  backHref = "/auth/login",
  backLabel = "Back to Sign In",
}: AuthContentProps) {
  return (
    <div className="w-full max-w-110 space-y-7">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {title}
        </h1>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>

      {activeTab ? (
        <AuthNavigation activeTab={activeTab} />
      ) : (
        <Link
          href={backHref}
          className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft
            size={16}
            strokeWidth={1.8}
            className="transition-transform duration-200 group-hover:-translate-x-1"
            aria-hidden="true"
          />
          {backLabel}
        </Link>
      )}
      
      {children}
    </div>
  );
}
