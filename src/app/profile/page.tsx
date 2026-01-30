import { volunteerProfile } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Recommendations } from "@/components/profile/Recommendations";
import { Separator } from "@/components/ui/separator";

export default function ProfilePage() {
    const userAvatar = PlaceHolderImages.find(p => p.id === volunteerProfile.avatarId);

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="flex flex-col items-center mb-12">
                <Avatar className="h-32 w-32 mb-4 border-4 border-primary/20">
                    <AvatarImage src={userAvatar?.imageUrl} alt={volunteerProfile.name} data-ai-hint={userAvatar?.imageHint} />
                    <AvatarFallback className="text-4xl">{volunteerProfile.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h1 className="text-4xl font-bold font-headline">{volunteerProfile.name}</h1>
                <p className="text-muted-foreground">Passionate Volunteer</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">About Me</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-foreground/80">{volunteerProfile.experience}</p>
                        </CardContent>
                    </Card>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline">My Skills</CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-wrap gap-2">
                                {volunteerProfile.skills.map(skill => (
                                    <Badge key={skill} variant="secondary">{skill}</Badge>
                                ))}
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline">My Interests</CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-wrap gap-2">
                                {volunteerProfile.interests.map(interest => (
                                    <Badge key={interest} variant="secondary">{interest}</Badge>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                </div>

                <div className="space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Recommended for You</CardTitle>
                        </CardHeader>
                        <CardContent>
                           <Recommendations />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                             <CardTitle className="font-headline">Volunteer History</CardTitle>
                        </CardHeader>
                         <CardContent className="space-y-4">
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="font-semibold">Food Bank Distribution</p>
                                    <p className="text-sm text-muted-foreground">City Changers</p>
                                </div>
                                <p className="text-sm text-muted-foreground">Sep 2024</p>
                            </div>
                             <Separator />
                              <div className="flex justify-between items-center">
                                <div>
                                    <p className="font-semibold">After-School Tutoring</p>
                                    <p className="text-sm text-muted-foreground">Future Leaders Initiative</p>
                                </div>
                                <p className="text-sm text-muted-foreground">Sep 2024</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
