'use client';

import type { MenuItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { updateMenuItemAvailability } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { getCategoryIcon } from '@/lib/utils';
import { Badge } from '../ui/badge';

interface MenuItemCardProps {
  item: MenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const { toast } = useToast();
  const CategoryIcon = getCategoryIcon(item.category);

  const handleAvailabilityChange = async (checked: boolean) => {
    const { success, error } = await updateMenuItemAvailability(item.id, checked);
    if (!success) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error,
      });
    }
  };

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-start justify-between">
          <span className="text-lg font-semibold leading-tight pr-4">{item.name}</span>
          <div className="flex items-center space-x-2">
            <Label htmlFor={`available-${item.id}`} className="sr-only">
              Available
            </Label>
            <Switch
              id={`available-${item.id}`}
              defaultChecked={item.available}
              onCheckedChange={handleAvailabilityChange}
            />
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between">
        <div>
          <p className="text-xl font-bold text-primary mb-2">
            ₹{item.price.toFixed(2)}
          </p>
          <div className="flex items-center text-sm text-muted-foreground mb-2">
            <CategoryIcon className="w-4 h-4 mr-2" />
            <span>{item.category}</span>
          </div>
          <Badge variant="secondary">{item.subCategory}</Badge>
        </div>
      </CardContent>
    </Card>
  );
}
