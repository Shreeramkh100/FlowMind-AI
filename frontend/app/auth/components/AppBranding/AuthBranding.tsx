import BrandingPreview from "@/app/auth/components/AppBranding/BrandingPreview";
import { BrainCircuit } from "lucide-react";

export default function AuthBranding() {
  return (
    <div className="flex h-full w-full flex-col justify-between gap-10">
      <div className="space-y-8">
        {/* Brand identity */}
        <div className="space-y-2">
          <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-foreground">
            <BrainCircuit className="h-7 w-7 text-primary" />

            FlowMind <span className="text-primary">AI</span>
          </h2>

          <p className="text-sm text-muted-foreground">
            Intelligent Project Management
          </p>
        </div>

        {/* Product preview */}
        <BrandingPreview />
      </div>

      {/* Product message */}
      <div className="max-w-lg space-y-3">
        <h3 className="text-xl font-semibold leading-relaxed tracking-tight text-foreground">
          Bring clarity to every project, connect your teams, and keep your
          work moving forward.
        </h3>

        <p className="text-sm leading-relaxed text-muted-foreground">
          Manage tasks, track sprint progress, and coordinate your team from
          one intelligent workspace.
        </p>
      </div>
    </div>
  );
}
