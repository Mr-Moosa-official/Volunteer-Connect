'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { getRecommendations } from '@/app/actions';
import type { Opportunity } from '@/lib/types';
import { Wand2, Loader2, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { organizations } from '@/lib/data';

export function Recommendations() {
  const [isPending, startTransition] = useTransition();
  const [recommendations, setRecommendations] = useState<Opportunity[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGetRecommendations = () => {
    setError(null);
    startTransition(async () => {
      const result = await getRecommendations();
      if (result.success && result.data) {
        setRecommendations(result.data);
         if(result.data.length === 0) {
            toast({
                title: "No new recommendations",
                description: "We couldn't find new opportunities matching your profile right now. Check back later!",
            });
        }
      } else {
        setError(result.error || 'An unknown error occurred.');
        toast({
            variant: "destructive",
            title: "Recommendation Failed",
            description: result.error || 'Could not fetch recommendations. Please try again.',
        });
      }
    });
  };

  return (
    <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
            Get personalized volunteer opportunities based on your profile, powered by AI.
        </p>
        <Button onClick={handleGetRecommendations} disabled={isPending} className="w-full">
            {isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
                <Wand2 className="mr-2 h-4 w-4" />
            )}
            {isPending ? 'Generating...' : 'Generate Recommendations'}
      </Button>
      {error && (
         <div className="text-destructive text-sm flex items-center gap-2">
            <AlertTriangle className="h-4 w-4"/>
            <p>{error}</p>
        </div>
      )}
      {recommendations.length > 0 && (
         <div className="mt-4 space-y-3">
             <h4 className="font-semibold">Top Matches:</h4>
            {recommendations.map((opp) => {
                const org = organizations.find(o => o.id === opp.organizationId);
                return (
                    <div key={opp.id} className="p-3 rounded-md border bg-secondary/30 hover:bg-secondary/70 transition-colors">
                        <Link href={`/opportunities/${opp.id}`} className="block">
                            <p className="font-semibold text-sm">{opp.title}</p>
                            <p className="text-xs text-muted-foreground">{org?.name}</p>
                        </Link>
                    </div>
                );
            })}
        </div>
      )}
    </div>
  );
}
