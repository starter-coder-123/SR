'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { useMenu } from '@/hooks/use-menu';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { addMenuItem, removeMenuItem } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import type { MenuItem } from '@/types';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Utensils } from 'lucide-react';

export default function UnavailableItems() {
  const { menuItems, loading, error } = useMenu();
  const { toast } = useToast();

  const unavailableItems = useMemo(
    () => menuItems.filter((item) => !item.available).sort((a,b) => a.name.localeCompare(b.name)),
    [menuItems]
  );

  const handleRemove = async (item: MenuItem) => {
    const { success, error, removedItem } = await removeMenuItem(item);
    if (success && removedItem) {
      toast({
        title: `Removed "${removedItem.name}"`,
        description: 'The item has been permanently removed from the menu.',
        action: (
          <Button variant="secondary" size="sm" onClick={() => handleUndo(removedItem)}>
            Undo
          </Button>
        ),
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error,
      });
    }
  };

  const handleUndo = async (item: MenuItem) => {
    const { success, error } = await addMenuItem(item);
    if (success) {
      toast({
        title: 'Restored',
        description: `"${item.name}" has been added back to the menu.`,
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error,
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Unavailable Items</h1>
            <p className="text-muted-foreground">
                Review and manage items that are currently off the menu.
            </p>
        </div>
        <Button asChild size="lg">
          <Link href="/voice">Get Started with Voice Assistant</Link>
        </Button>
      </div>

       {error && (
        <Alert variant="destructive">
          <AlertTitle>Error Loading Menu</AlertTitle>
          <AlertDescription>
            Could not load menu from the database.
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Items Marked as Unavailable</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                    <TableCell className="text-right"><Skeleton className="h-4 w-12 ml-auto" /></TableCell>
                    <TableCell className="text-right"><Skeleton className="h-8 w-20 ml-auto" /></TableCell>
                  </TableRow>
                ))
              ) : unavailableItems.length > 0 ? (
                unavailableItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>{item.category}</TableCell>
                    <TableCell className="text-right">₹{item.price.toFixed(2)}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleRemove(item)}
                      >
                        Remove
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Utensils className="h-8 w-8 text-muted-foreground" />
                      <p className="text-muted-foreground">No unavailable items.</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
