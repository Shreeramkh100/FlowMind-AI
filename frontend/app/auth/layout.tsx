import AuthBranding from "@/app/auth/components/AppBranding/AuthBranding";
import { ThemeToggle } from "@/components/custom/ThemeToggle";
import type { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="min-h-dvh bg-background p-2 lg:p-3 2xl:p-4">
      <div className="grid min-h-[calc(100dvh-1rem)] grid-cols-1 xl:grid-cols-[42%_58%]">
        {/* Branding panel */}
        <aside className="hidden min-h-0 p-2 xl:flex">
          <div className="flex min-h-[calc(100dvh-2rem)] w-full flex-col rounded-2xl bg-muted p-8 2xl:p-10">
            <AuthBranding />
          </div>
        </aside>

        {/* Authentication content */}
        <section className="relative flex min-w-0 items-center justify-center px-4 py-8 lg:px-8 2xl:px-12">
          <div className="absolute right-3 top-3 z-50 2xl:right-5 2xl:top-5">
            <ThemeToggle />
          </div>

          {children}
        </section>
      </div>
    </main>
  );
}
