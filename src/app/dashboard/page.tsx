import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import { opportunities, organizations } from "@/lib/data";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const orgOpportunities = opportunities.filter(opp => opp.organizationId === 'org1');

export default function DashboardPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-4xl font-bold font-headline">Organization Dashboard</h1>
                    <p className="text-muted-foreground">Manage your volunteer opportunities and applications.</p>
                </div>
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Post New Opportunity
                </Button>
            </div>

            <div className="grid gap-8">
                 <Card>
                    <CardHeader>
                        <CardTitle>My Listings</CardTitle>
                        <CardDescription>A list of your current and past volunteer opportunities.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Title</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead className="text-center">Applicants</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {orgOpportunities.map(opp => (
                                    <TableRow key={opp.id}>
                                        <TableCell className="font-medium">{opp.title}</TableCell>
                                        <TableCell>
                                            <Badge variant={new Date(opp.date) > new Date() ? "default" : "secondary"} className={new Date(opp.date) > new Date() ? "bg-green-100 text-green-800" : ""}>
                                                {new Date(opp.date) > new Date() ? "Active" : "Past"}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>{new Date(opp.date).toLocaleDateString()}</TableCell>
                                        <TableCell className="text-center">{Math.floor(Math.random() * 20) + 5}</TableCell>
                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                        <span className="sr-only">Open menu</span>
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem>View Applicants</DropdownMenuItem>
                                                    <DropdownMenuItem>Edit</DropdownMenuItem>
                                                    <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                 </Card>
            </div>
        </div>
    )
}
