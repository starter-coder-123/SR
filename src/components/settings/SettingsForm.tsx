'use client';

import { useSettings } from '@/hooks/use-settings';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

export default function SettingsForm() {
  const { settings, setWakeWord, isLoaded } = useSettings();

  if (!isLoaded) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Settings</CardTitle>
          <CardDescription>Loading your preferences...</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="h-8 bg-muted rounded animate-pulse w-1/2"></div>
          <div className="h-10 bg-muted rounded animate-pulse w-full"></div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Voice Assistant</CardTitle>
        <CardDescription>
          Changes are saved automatically.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="wakeword">Wake Word</Label>
          <Input
            id="wakeword"
            placeholder="e.g., 'Hello Assistant'"
            value={settings.wakeWord}
            onChange={(e) => setWakeWord(e.target.value)}
            disabled
          />
          <p className="text-sm text-muted-foreground">Wake word functionality is not yet implemented.</p>
        </div>
      </CardContent>
    </Card>
  );
}
