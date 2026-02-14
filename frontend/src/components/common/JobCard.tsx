import { MapPin, Building2, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

interface JobCardProps {
    id: string;
    title: string;
    company: string;
    location: string;
    type: string;
    salary?: string;
    postedAt?: string;
}

export const JobCard = ({ id, title, company, location, type, salary, postedAt }: JobCardProps) => {
    return (
        <Card className="group relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg border-border/50 bg-card/50 backdrop-blur-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

            <CardHeader>
                <div className="flex justify-between items-start">
                    <div className="space-y-1">
                        <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                            {title}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-2">
                            <Building2 className="h-4 w-4" /> {company}
                        </CardDescription>
                    </div>
                    <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                        {type}
                    </Badge>
                </div>
            </CardHeader>

            <CardContent className="space-y-2">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" /> {location}
                    </div>
                    {salary && (
                        <div className="flex items-center gap-1">
                            <span>💰</span> {salary}
                        </div>
                    )}
                    {postedAt && (
                        <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" /> {postedAt}
                        </div>
                    )}
                </div>
            </CardContent>

            <CardFooter>
                <Button asChild className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                    <Link to={`/jobs/${id}`} className="flex items-center justify-center gap-2">
                        View Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    );
};
