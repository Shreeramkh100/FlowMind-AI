import { cn } from "@/lib/utils";
import Link from "next/link";

interface AuthNavigationProps {
  activeTab: "login" | "register";
}

const navigationItems = [
  {
    label: "Sign In",
    href: "/auth/login",
    value: "login",
  },
  {
    label: "Create Account",
    href: "/auth/register",
    value: "register",
  },
] as const;

export default function AuthNavigation({
  activeTab,
}: AuthNavigationProps) {
  return (
    <nav
      aria-label="Authentication navigation"
      className="grid w-full grid-cols-2 rounded-lg bg-muted p-1"
    >
      {navigationItems.map((item) => {
        const isActive = activeTab === item.value;

        return (
          <Link
            key={item.value}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
