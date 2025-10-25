import { Settings as SettingsIcon } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Customize your study planner</p>
      </div>
      
      <div className="flex flex-col items-center justify-center py-20">
        <SettingsIcon className="w-16 h-16 text-muted-foreground mb-4" />
        <h2 className="text-xl font-medium text-foreground mb-2">Settings Coming Soon</h2>
        <p className="text-sm text-muted-foreground text-center max-w-md">
          Customize notifications, themes, and preferences
        </p>
      </div>
    </div>
  );
}
