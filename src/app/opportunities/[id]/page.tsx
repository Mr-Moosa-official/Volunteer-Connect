import { notFound } from 'next/navigation';
import Image from 'next/image';
import { opportunities, organizations } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Users, Heart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

type OpportunityPageProps = {
  params: {
    id: string;
  };
};

export function generateStaticParams() {
  return opportunities.map((opp) => ({
    id: opp.id,
  }));
}

export default function OpportunityPage({ params }: OpportunityPageProps) {
  const opportunity = opportunities.find((opp) => opp.id === params.id);

  if (!opportunity) {
    notFound();
  }

  const organization = organizations.find(
    (org) => org.id === opportunity.organizationId
  );
  const image = PlaceHolderImages.find((img) => img.id === opportunity.imageId);
  const orgLogo = PlaceHolderImages.find(p => p.id === organization?.logoId);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden mb-8 shadow-lg">
        {image && (
          <Image
            src={image.imageUrl}
            alt={image.description}
            data-ai-hint={image.imageHint}
            fill
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-black/40 flex items-end p-8">
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-white">
                {opportunity.title}
            </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl font-headline">Opportunity Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <p className="text-foreground/80 leading-relaxed">{opportunity.description}</p>
                    <div>
                        <h3 className="font-semibold mb-2">Required Skills</h3>
                        <div className="flex flex-wrap gap-2">
                            {opportunity.requiredSkills.map(skill => (
                                <Badge key={skill} variant="secondary">{skill}</Badge>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="space-y-8">
          <Card>
            <CardContent className="p-6 flex flex-col items-center justify-center text-center">
                <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg font-bold">
                    <Heart className="mr-2 h-5 w-5" /> Apply Now
                </Button>
                 <p className="text-xs text-muted-foreground mt-2">Applications close soon!</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
                {organization && orgLogo && (
                    <Avatar className="h-16 w-16">
                        <AvatarImage src={orgLogo.imageUrl} alt={organization.name} data-ai-hint={orgLogo.imageHint} />
                        <AvatarFallback>{organization.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                )}
                <div>
                     <CardTitle className="text-xl font-headline">{organization?.name}</CardTitle>
                     <Badge variant="outline">{opportunity.category}</Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
                <div className="flex items-center gap-3 text-muted-foreground">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>{opportunity.location}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span>{new Date(opportunity.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                 <div className="flex items-center gap-3 text-muted-foreground">
                    <Users className="h-5 w-5 text-primary" />
                    <span>5-10 volunteers needed</span>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
