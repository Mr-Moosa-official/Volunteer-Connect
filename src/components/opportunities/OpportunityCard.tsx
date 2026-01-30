import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Calendar } from 'lucide-react';
import type { Opportunity } from '@/lib/types';
import { organizations } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface OpportunityCardProps {
  opportunity: Opportunity;
}

export function OpportunityCard({ opportunity }: OpportunityCardProps) {
  const organization = organizations.find(
    (org) => org.id === opportunity.organizationId
  );
  const image = PlaceHolderImages.find((img) => img.id === opportunity.imageId);

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader>
        <div className="relative h-48 w-full mb-4">
            {image && (
              <Image
                src={image.imageUrl}
                alt={image.description}
                data-ai-hint={image.imageHint}
                fill
                className="object-cover rounded-t-lg"
              />
            )}
        </div>
        <CardTitle className="font-headline text-xl">{opportunity.title}</CardTitle>
        <p className="text-sm text-muted-foreground">{organization?.name}</p>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-foreground/80 mb-4">{opportunity.shortDescription}</p>
        <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{opportunity.category}</Badge>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4">
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
             <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>{opportunity.location}</span>
            </div>
             <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{new Date(opportunity.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
        </div>
        <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
          <Link href={`/opportunities/${opportunity.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
