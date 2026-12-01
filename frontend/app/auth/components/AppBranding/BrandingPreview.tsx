import ActivityChart from "@/app/auth/components/AppBranding/ActivityChart";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const activities = [
  "Sprint velocity",
  "Milestones",
  "Team collaboration",
  "Task completion",
];

export default function BrandingPreview() {
  return (
    <Card className="w-full gap-4 border-border bg-card p-5 shadow-sm">
      <div className="flex flex-wrap gap-2">
        {activities.map((activity) => (
          <Badge
            key={activity}
            variant="secondary"
            className="gap-2 rounded-full px-3 py-1.5 font-normal"
          >
            <span className="h-2 w-2 rounded-full bg-green-500" />
            {activity}
          </Badge>
        ))}
      </div>

      <ActivityChart />

      <div className="flex justify-end">
        <p className="text-sm font-medium text-muted-foreground">
          <span className="text-lg font-semibold text-foreground">
            98.4%
          </span>{" "}
          on Schedule
        </p>
      </div>
    </Card>
  );
}
