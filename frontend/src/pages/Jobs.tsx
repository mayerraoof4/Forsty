import { useState, useEffect } from "react";
import { Search, MapPin } from "lucide-react";
import { getJobs, Job } from "../api/jobs";
import { JobCard } from "../components/common/JobCard";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Skeleton } from "../components/ui/skeleton";
import { PageContainer } from "../components/layout/PageContainer";

export const Jobs = () => {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [locationFilter, setLocationFilter] = useState("");

    useEffect(() => {
        // Mock data for initial dev if backend is empty/down
        const mockJobs: Job[] = [
            { id: "1", title: "Senior Frontend Engineer", company: "TechCorp", location: "Remote", type: "Full-time", description: "...", requirements: [], salary: "$120k - $160k", postedAt: "2 days ago" },
            { id: "2", title: "AI Research Scientist", company: "OpenAI", location: "San Francisco, CA", type: "Full-time", description: "...", requirements: [], salary: "$180k - $250k", postedAt: "1 day ago" },
            { id: "3", title: "Product Designer", company: "CreativeStudio", location: "New York, NY", type: "Contract", description: "...", requirements: [], salary: "$80/hr", postedAt: "5 hours ago" },
        ];

        const fetchJobs = async () => {
            try {
                const data = await getJobs();
                if (data && data.length > 0) {
                    setJobs(data);
                    setFilteredJobs(data);
                } else {
                    setJobs(mockJobs);
                    setFilteredJobs(mockJobs);
                }
            } catch (error) {
                console.error("Failed to fetch jobs using mock data", error);
                setJobs(mockJobs);
                setFilteredJobs(mockJobs);
            } finally {
                setLoading(false);
            }
        };

        fetchJobs();
    }, []);

    useEffect(() => {
        const lowerTerm = searchTerm.toLowerCase();
        const lowerLoc = locationFilter.toLowerCase();

        const filtered = jobs.filter(job =>
            (job.title.toLowerCase().includes(lowerTerm) || job.company.toLowerCase().includes(lowerTerm)) &&
            job.location.toLowerCase().includes(lowerLoc)
        );
        setFilteredJobs(filtered);
    }, [searchTerm, locationFilter, jobs]);

    return (
        <PageContainer>
            <div className="mb-8 space-y-4">
                <h1 className="text-3xl font-bold tracking-tight">Browse Open Positions</h1>
                <p className="text-muted-foreground">Find your dream job with AI-powered matching.</p>

                <div className="flex flex-col gap-4 md:flex-row">
                    <div className="relative flex-1">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search by title, company, or keywords..."
                            className="pl-9"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="relative w-full md:w-1/3">
                        <MapPin className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Location"
                            className="pl-9"
                            value={locationFilter}
                            onChange={(e) => setLocationFilter(e.target.value)}
                        />
                    </div>
                    <Button variant="default">Search</Button>
                </div>
            </div>

            {loading ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <Skeleton key={i} className="h-[200px] w-full rounded-xl" />
                    ))}
                </div>
            ) : filteredJobs.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredJobs.map((job) => (
                        <JobCard
                            key={job.id}
                            id={job.id}
                            title={job.title}
                            company={job.company}
                            location={job.location}
                            type={job.type}
                            salary={job.salary}
                            postedAt={job.postedAt}
                        />
                    ))}
                </div>
            ) : (
                <div className="py-20 text-center">
                    <h3 className="text-lg font-semibold">No jobs found</h3>
                    <p className="text-muted-foreground">Try adjusting your search criteria.</p>
                </div>
            )}
        </PageContainer>
    );
};
