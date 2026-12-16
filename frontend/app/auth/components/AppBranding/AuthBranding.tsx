import Image from "next/image";

import BrandingPreview from "@/app/auth/components/AppBranding/BrandingPreview";

export default function AuthBranding() {
  return (
    <div className="flex h-full min-h-0 w-full min-w-0 flex-col justify-between gap-10">
      <div className="min-w-0 space-y-8">
        {/* Brand identity */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            {/* Light mode logo */}
            <Image
              src="/logo/logo-light.png"
              alt="FlowMind AI"
              width={32}
              height={32}
              className="size-8 object-contain dark:hidden"
            />
            {/* Dark mode logo */}
            <Image
              src="/logo/logo-dark.png"
              alt="FlowMind AI"
              width={32}
              height={32}
              className="hidden size-8 object-contain dark:block"
            />

            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              FlowMind <span className="text-primary">AI</span>
            </h2>
          </div>

          <p className="text-sm text-muted-foreground">Intelligent Project Management</p>
        </div>

        {/* Product preview */}
        <BrandingPreview />
      </div>

      {/* Product message */}
      <div className="max-w-lg space-y-3">
        <h3 className="text-xl font-semibold leading-relaxed tracking-tight text-foreground">
          Bring clarity to every project, connect your teams, and keep your work moving forward.
        </h3>

        <p className="text-sm leading-relaxed text-muted-foreground">
          Manage tasks, track sprint progress, and coordinate your team from one intelligent workspace.
        </p>
      </div>
    </div>
  );
}
