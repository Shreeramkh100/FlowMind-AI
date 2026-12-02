import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function AuthMessageCardSkeleton() {
  return (
    <Card className="w-full border-border shadow-sm">
      <CardContent className="flex flex-col items-center gap-5 pt-8 pb-8 text-center">
        {/* Icon placeholder */}
        <Skeleton className="size-16 rounded-full" />

        <div className="flex w-full flex-col items-center gap-3">
          {/* Title */}
          <Skeleton className="h-6 w-56" />

          {/* Message */}
          <Skeleton className="h-4 w-64 max-w-full" />

          {/* Footer */}
          <Skeleton className="h-3 w-40" />
        </div>
      </CardContent>
    </Card>
  );
}
