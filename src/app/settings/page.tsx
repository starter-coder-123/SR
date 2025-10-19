import SettingsForm from '@/components/settings/SettingsForm';

export default function SettingsPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
        <div className="mx-auto max-w-xl">
            <div className="space-y-2 mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground">
                    Configure the AI Voice Assistant to your preferences.
                </p>
            </div>
            <SettingsForm />
      </div>
    </div>
  );
}
