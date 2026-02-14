import { useEffect, useState } from 'react';
import { getCompanies, Company } from '../api/companies';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Building2, Globe, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';

export const Companies = () => {
    const [companies, setCompanies] = useState<Company[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCompanies = async () => {
            try {
                const data = await getCompanies();
                setCompanies(data.companies);
            } catch (err) {
                console.error('Failed to fetch companies:', err);
                setError('Failed to load companies');
            } finally {
                setIsLoading(false);
            }
        };

        fetchCompanies();
    }, []);

    return (
        <div className="container py-10">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold tracking-tight">Top Companies Hiring Now</h1>
                <p className="mt-2 text-muted-foreground">
                    Discover the best workplaces and find your dream job.
                </p>
            </div>

            {isLoading ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="h-48 w-full animate-pulse rounded-xl bg-muted" />
                    ))}
                </div>
            ) : error ? (
                <div className="text-center text-red-500">{error}</div>
            ) : companies.length === 0 ? (
                <div className="text-center text-muted-foreground">
                    No companies found using the platform yet.
                </div>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {companies.map((company) => (
                        <Card key={company.id} className="transition-all hover:shadow-md">
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                            {company.logo_url ? (
                                                <img src={company.logo_url} alt={company.name} className="h-8 w-8 object-contain" />
                                            ) : (
                                                <Building2 className="h-6 w-6 text-primary" />
                                            )}
                                        </div>
                                        <div>
                                            <CardTitle className="text-lg">{company.name}</CardTitle>
                                            {company.industry && (
                                                <Badge variant="secondary" className="mt-1">
                                                    {company.industry}
                                                </Badge>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="line-clamp-3 mb-4">
                                    {company.description}
                                </CardDescription>
                                <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                                    {company.location && (
                                        <div className="flex items-center gap-2">
                                            <MapPin className="h-4 w-4" />
                                            <span>{company.location}</span>
                                        </div>
                                    )}
                                    {company.website && (
                                        <div className="flex items-center gap-2">
                                            <Globe className="h-4 w-4" />
                                            <a
                                                href={company.website}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="hover:text-primary hover:underline"
                                            >
                                                Visit Website
                                            </a>
                                        </div>
                                    )}
                                </div>
                                <Button className="mt-4 w-full" variant="outline">
                                    View Open Positions
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};
