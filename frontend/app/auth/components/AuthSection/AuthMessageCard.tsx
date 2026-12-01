import { Card, CardContent } from "@/components/ui/card";
import { type AuthMessageStatus } from "@/utils/types/auth.types";
import { CheckCircle2, Loader2, Mail, XCircle } from "lucide-react";

interface AuthStatusCardProps {
  status: AuthMessageStatus;
  title: string;
  message: string;
  footer?: string;
}

const statusConfig = {
  loading: {
    icon: Loader2,
    iconClassName: "animate-spin text-blue-600",
    iconBgClassName: "bg-blue-500/10",
  },
  success: {
    icon: CheckCircle2,
    iconClassName: "text-green-600",
    iconBgClassName: "bg-green-500/10",
  },
  error: {
    icon: XCircle,
    iconClassName: "text-destructive",
    iconBgClassName: "bg-destructive/10",
  },
  notice: {
    icon: Mail,
    iconClassName: "text-amber-600",
    iconBgClassName: "bg-amber-500/10",
  },
};

export default function AuthStatusCard({
  status,
  title,
  message,
  footer,
}: AuthStatusCardProps) {

  const { icon: StatusIcon, iconClassName, iconBgClassName } = statusConfig[status];

  return (
    <Card
      className="w-full border-border shadow-sm"
      role={status === "error" ? "alert" : "status"}
      aria-live={status === "loading" ? "polite" : "off"}
    >
      <CardContent className="flex flex-col items-center gap-5 pt-8 pb-8 text-center">
        <div className={`flex size-16 items-center justify-center rounded-full ${iconBgClassName}`}>
          <StatusIcon
            className={`size-9 ${iconClassName}`}
            aria-hidden="true"
          />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-semibold">
            {title}
          </h2>

          <p className="text-sm text-muted-foreground">
            {message}
          </p>

          {footer && (
            <p className="text-xs text-muted-foreground">
              {footer}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
