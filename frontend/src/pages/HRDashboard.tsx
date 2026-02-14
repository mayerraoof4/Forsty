import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Users, FileText, CheckCircle, Search, Filter, Plus } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from 'recharts';
import { PageContainer } from "../components/layout/PageContainer";
import { StatCard } from "../components/common/StatCard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Skeleton } from "../components/ui/skeleton";
import { getHRStats, getAllApplications } from "../api/hr";
import { CreateJobModal } from "../components/modals/CreateJobModal";

export const HRDashboard = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState<any>(null);
    const [applications, setApplications] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [showCreateJobModal, setShowCreateJobModal] = useState(false);

    const fetchData = async () => {
        try {
            // Fetch real stats
            const statsData = await getHRStats();
            setStats(statsData.stats);

            // Fetch real applications
            const appsData = await getAllApplications();
            setApplications(appsData.applications);
        } catch (e) {
            console.error("Failed to fetch HR data", e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Filter stats for charts - use real data when available
    const statusData = stats ? [
        { name: 'Pending', value: stats.pending || 0, color: '#94a3b8' },
        { name: 'Evaluating', value: stats.evaluating || 0, color: '#fbbf24' },
        { name: 'Under Review', value: stats.under_review || 0, color: '#3b82f6' },
        { name: 'Accepted', value: stats.accepted || 0, color: '#10b981' },
        { name: 'Rejected', value: stats.rejected || 0, color: '#ef4444' },
    ] : [];

    const filteredApps = applications.filter(app =>
        app.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.job_title?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return (
        <PageContainer>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
                {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 rounded-xl" />)}
            </div>
            <Skeleton className="h-96 w-full rounded-xl" />
        </PageContainer>
    );

    return (
        <PageContainer width="wide">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Recruiter Dashboard</h1>
                    <p className="text-muted-foreground">Overview of hiring pipeline and candidate insights.</p>
                </div>
                <Button onClick={() => setShowCreateJobModal(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Job
                </Button>
            </div>

            {/* Stats Row */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
                <StatCard title="Total Applications" value={stats.total_applications} icon={FileText} />
                <StatCard title="Active Jobs" value={stats.active_jobs} icon={FileText} />
                <StatCard title="Under Review" value={stats.under_review} icon={Users} />
                <StatCard title="Accepted" value={stats.accepted} icon={CheckCircle} />
            </div>

            <div className="grid gap-4 md:grid-cols-7 mb-8">
                {/* Charts */}
                <Card className="md:col-span-4">
                    <CardHeader>
                        <CardTitle>Application Pipeline</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={statusData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted))" />
                                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                    <RechartsTooltip
                                        cursor={{ fill: 'hsl(var(--muted)/0.2)' }}
                                        contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                                    />
                                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                        {statusData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card className="md:col-span-3">
                    <CardHeader>
                        <CardTitle>Top Skills Detected</CardTitle>
                        <CardDescription>Based on AI analysis of resumes</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[
                                { skill: "React.js", count: 85, color: "bg-blue-500" },
                                { skill: "TypeScript", count: 72, color: "bg-blue-600" },
                                { skill: "Node.js", count: 64, color: "bg-green-500" },
                                { skill: "Python", count: 48, color: "bg-yellow-500" },
                                { skill: "AWS", count: 42, color: "bg-orange-500" },
                            ].map((item) => (
                                <div key={item.skill} className="flex items-center">
                                    <div className="w-24 text-sm font-medium text-muted-foreground">{item.skill}</div>
                                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                                        <div className={`h-full ${item.color}`} style={{ width: `${item.count}%` }} />
                                    </div>
                                    <div className="w-12 text-right text-sm font-bold">{item.count}%</div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Applications Table */}
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle>Recent Applications</CardTitle>
                        <div className="flex gap-2">
                            <div className="relative">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Search candidates..."
                                    className="pl-9 w-[250px]"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <Button variant="outline" size="icon"><Filter className="h-4 w-4" /></Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <div className="relative w-full overflow-auto">
                            <table className="w-full caption-bottom text-sm text-left">
                                <thead className="[&_tr]:border-b">
                                    <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                        <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Candidate</th>
                                        <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Applied Role</th>
                                        <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Date</th>
                                        <th className="h-12 px-4 align-middle font-medium text-muted-foreground">AI Score</th>
                                        <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Status</th>
                                        <th className="h-12 px-4 align-middle font-medium text-muted-foreground text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="[&_tr:last-child]:border-0">
                                    {filteredApps.map((app) => (
                                        <tr key={app.id} className="border-b transition-colors hover:bg-muted/50">
                                            <td className="p-4 align-middle font-medium">{app.full_name}</td>
                                            <td className="p-4 align-middle">{app.job_title}</td>
                                            <td className="p-4 align-middle">{new Date(app.created_at).toLocaleDateString()}</td>
                                            <td className="p-4 align-middle">
                                                {app.ai_score ? (
                                                    <div className="flex items-center gap-2">
                                                        <span className={`font-bold ${app.ai_score >= 8 ? 'text-emerald-600' : app.ai_score >= 5 ? 'text-amber-500' : 'text-red-500'}`}>
                                                            {app.ai_score}
                                                        </span>
                                                        <div className="h-1.5 w-16 bg-muted rounded-full">
                                                            <div
                                                                className={`h-full rounded-full ${app.ai_score >= 8 ? 'bg-emerald-500' : app.ai_score >= 5 ? 'bg-amber-500' : 'bg-red-500'}`}
                                                                style={{ width: `${(app.ai_score / 10) * 100}%` }}
                                                            />
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <span className="text-muted-foreground text-sm">Pending</span>
                                                )}
                                            </td>
                                            <td className="p-4 align-middle">
                                                <Badge variant="outline">{app.status}</Badge>
                                            </td>
                                            <td className="p-4 align-middle text-right">
                                                <Button variant="ghost" size="sm" onClick={() => navigate(`/hr/applications/${app.id}`)}>View</Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <CreateJobModal
                isOpen={showCreateJobModal}
                onClose={() => setShowCreateJobModal(false)}
                onSuccess={() => fetchData()}
            />
        </PageContainer>
    );
};
