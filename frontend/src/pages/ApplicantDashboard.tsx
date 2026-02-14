import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FileText, Calendar, Building2, AlertCircle } from "lucide-react";
import { PageContainer } from "../components/layout/PageContainer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { StatusStepper, ApplicationStatus } from "../components/common/StatusStepper";
import { ScoreGauge } from "../components/common/ScoreGauge";
import { Badge } from "../components/ui/badge";
import { Skeleton } from "../components/ui/skeleton";
import { EmptyState } from "../components/common/EmptyState";
import { getMyApplications } from "../api/jobs";

interface Application {
    id: string;
    jobTitle: string;
    company: string;
    status: ApplicationStatus;
    appliedDate: string;
    aiScore?: number;
    feedback?: string;
    nextStep?: string;
}

export const ApplicantDashboard = () => {
    const navigate = useNavigate();
    const [applications, setApplications] = useState<Application[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchApps = async () => {
            try {
                const data = await getMyApplications();
                // Map backend response to frontend interface if needed
                // Backend returns { applications: [...] }
                // We need to map the structure if it differs slightly
                // Backend: job_id, full_name, etc. + job: { title, ... }
                // Frontend: jobTitle, company, appliedDate, ...

                const mappedApps = data.applications.map((app: any) => ({
                    id: app.id,
                    jobTitle: app.job?.title || "Unknown Role",
                    company: app.job?.company || "Unknown Company",
                    status: app.status,
                    appliedDate: new Date(app.created_at).toLocaleDateString(),
                    aiScore: app.ai_score,
                    feedback: app.ai_feedback,
                }));

                setApplications(mappedApps);
            } catch (err) {
                console.error("Failed to fetch applications", err);
            } finally {
                setLoading(false);
            }
        };
        fetchApps();
    }, []);

    return (
        <PageContainer>
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">My Applications</h1>
                    <p className="text-muted-foreground">Track the status of your job applications.</p>
                </div>
                <Button asChild>
                    <Link to="/jobs">Find More Jobs</Link>
                </Button>
            </div>

            {loading ? (
                <div className="space-y-4">
                    {[1, 2].map(i => <Skeleton key={i} className="h-48 w-full rounded-xl" />)}
                </div>
            ) : applications.length > 0 ? (
                <div className="space-y-6">
                    {applications.map((app) => (
                        <Card key={app.id} className="overflow-hidden">
                            <CardHeader className="bg-muted/10 pb-4">
                                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                                    <div>
                                        <CardTitle className="text-xl">{app.jobTitle}</CardTitle>
                                        <CardDescription className="flex items-center gap-2 mt-1">
                                            <Building2 className="h-4 w-4" /> {app.company}
                                            <span className="text-muted-foreground/30">•</span>
                                            <Calendar className="h-4 w-4" /> Applied on {app.appliedDate}
                                        </CardDescription>
                                    </div>
                                    <Badge variant={app.status === 'rejected' ? 'destructive' : 'secondary'} className="w-fit text-sm capitalize">
                                        {app.status.replace('_', ' ')}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="pt-6">
                                <div className="flex flex-col gap-8 lg:flex-row">
                                    <div className="flex-1 space-y-6">
                                        <StatusStepper currentStatus={app.status} />

                                        {app.feedback && (
                                            <div className="rounded-lg border bg-muted/20 p-4">
                                                <div className="flex items-start gap-3">
                                                    <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
                                                    <div>
                                                        <h4 className="font-semibold text-sm">AI Insights</h4>
                                                        <p className="text-sm text-muted-foreground mt-1">{app.feedback}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {app.aiScore && (
                                        <div className="flex flex-none flex-col items-center justify-center border-l-0 border-t pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                                            <ScoreGauge score={app.aiScore * 10} />
                                            <span className="text-xs font-medium text-muted-foreground mt-2">Match Score</span>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : (
                <EmptyState
                    icon={FileText}
                    title="No applications yet"
                    description="You haven't applied to any jobs yet. Start browsing to find your next opportunity."
                    action={{ label: "Browse Jobs", onClick: () => navigate('/jobs') }}
                />
            )}
        </PageContainer>
    );
};
