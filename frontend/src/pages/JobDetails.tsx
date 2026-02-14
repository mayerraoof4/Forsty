import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Building2, MapPin, Clock, CheckCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Job, applyToJob, getJobById } from "../api/jobs";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Skeleton } from "../components/ui/skeleton";
import { Input } from "../components/ui/input";
import { PageContainer } from "../components/layout/PageContainer";
import { useAuthStore } from "../store/authStore";

// Type for modal - using a simple conditional render for MVP instead of complex Dialog to save steps/files
// Ideally use shadcn Dialog

const applySchema = z.object({
    fullName: z.string().min(2, "Name required"),
    email: z.string().email("Invalid email"),
    coverLetter: z.string().optional(),
    resume: z.any().refine((files) => files?.length === 1, "Resume is required"),
});

type ApplyFormValues = z.infer<typeof applySchema>;

export const JobDetails = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { isAuthenticated } = useAuthStore();
    const [job, setJob] = useState<Job | null>(null);
    const [loading, setLoading] = useState(true);
    const [isApplying, setIsApplying] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const response = await getJobById(id!);
                setJob(response.job);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetchJob();
    }, [id]);

    const { register, handleSubmit, formState: { errors } } = useForm<ApplyFormValues>({
        resolver: zodResolver(applySchema)
    });

    const onApply = async (data: ApplyFormValues) => {
        setIsApplying(true);
        try {
            const formData = new FormData();
            formData.append("job_id", id!);
            formData.append("full_name", data.fullName);
            formData.append("email", data.email);
            formData.append("phone", ""); // Optional field
            formData.append("resume", data.resume[0]);

            await applyToJob(id!, formData);
            setSuccess(true);
            setTimeout(() => {
                setShowModal(false);
                setSuccess(false);
                navigate('/app'); // Redirect to applicant dashboard
            }, 2000);
        } catch (e) {
            console.error(e);
        } finally {
            setIsApplying(false);
        }
    };

    if (loading) return <PageContainer><Skeleton className="h-64 w-full" /></PageContainer>;
    if (!job) return <PageContainer>Job not found</PageContainer>;

    return (
        <PageContainer width="narrow">
            <Button variant="ghost" className="mb-6 pl-0 hover:pl-2 transition-all" onClick={() => navigate("/jobs")}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Jobs
            </Button>

            <div className="mb-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
                        <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                            <span className="flex items-center gap-1"><Building2 className="h-4 w-4" /> {job.company}</span>
                            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {job.location}</span>
                            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {job.postedAt}</span>
                        </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                        <Badge variant="secondary" className="text-lg px-4 py-1">{job.type}</Badge>
                        {job.salary && <span className="font-medium text-emerald-600">{job.salary}</span>}
                    </div>
                </div>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
                <div className="md:col-span-2 space-y-8">
                    <section>
                        <h2 className="text-xl font-semibold mb-4">About the Role</h2>
                        <p className="text-muted-foreground leading-relaxed">{job.description}</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4">Requirements</h2>
                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            {job.requirements.map((req, i) => (
                                <li key={i}>{req}</li>
                            ))}
                        </ul>
                    </section>
                </div>

                <div className="md:col-span-1">
                    <div className="sticky top-24 rounded-xl border bg-card p-6 shadow-sm">
                        <h3 className="font-semibold mb-4">Interested?</h3>
                        <Button
                            className="w-full"
                            size="lg"
                            variant="premium"
                            onClick={() => {
                                if (!isAuthenticated) navigate("/login", { state: { from: `/jobs/${id}` } });
                                else setShowModal(true);
                            }}
                        >
                            Apply Now
                        </Button>
                        <p className="mt-4 text-xs text-center text-muted-foreground">
                            {isAuthenticated ? "Click to apply quickly" : "Please login to apply"}
                        </p>
                    </div>
                </div>
            </div>

            {/* Simple Modal Implementation */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <div className="w-full max-w-lg rounded-xl bg-background p-6 shadow-2xl animate-in zoom-in-95 duration-200">
                        {success ? (
                            <div className="flex flex-col items-center justify-center py-8 text-center">
                                <div className="h-16 w-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                                    <CheckCircle className="h-8 w-8 text-emerald-600" />
                                </div>
                                <h3 className="text-2xl font-bold mb-2">Application Sent!</h3>
                                <p className="text-muted-foreground">Good luck! You can track your status in the dashboard.</p>
                            </div>
                        ) : (
                            <>
                                <h2 className="text-2xl font-bold mb-1">Apply for {job.title}</h2>
                                <p className="text-muted-foreground mb-6">at {job.company}</p>

                                <form onSubmit={handleSubmit(onApply)} className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Full Name</label>
                                        <Input {...register("fullName")} className={errors.fullName ? "border-red-500" : ""} />
                                        {errors.fullName && <span className="text-xs text-red-500">{errors.fullName.message}</span>}
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Email</label>
                                        <Input type="email" {...register("email")} className={errors.email ? "border-red-500" : ""} />
                                        {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Resume (PDF/DOC)</label>
                                        <Input type="file" {...register("resume")} className={errors.resume ? "border-red-500" : ""} />
                                        {errors.resume && <span className="text-xs text-red-500">{String(errors.resume.message)}</span>}
                                    </div>

                                    <div className="flex justify-end gap-3 mt-6">
                                        <Button type="button" variant="ghost" onClick={() => setShowModal(false)}>Cancel</Button>
                                        <Button type="submit" disabled={isApplying}>
                                            {isApplying ? "Submitting..." : "Submit Application"}
                                        </Button>
                                    </div>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            )}
        </PageContainer>
    );
};
