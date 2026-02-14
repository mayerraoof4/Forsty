import { CheckCircle2, FileText, Search, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

export const HowItWorks = () => {
    const steps = [
        {
            icon: <Search className="h-10 w-10 text-primary" />,
            title: "1. Find Your Role",
            description: "Browse thousands of job listings from top companies. Filter by industry, location, and role type to find the perfect match for your skills."
        },
        {
            icon: <FileText className="h-10 w-10 text-primary" />,
            title: "2. Prepare Your Resume",
            description: "Upload your resume in PDF or Word format. Our system accepts standard formats to ensure your profile is parsed correctly."
        },
        {
            icon: <Sparkles className="h-10 w-10 text-primary" />,
            title: "3. Get AI Feedback",
            description: "Our advanced Gemini AI analyzes your resume against the job description. Get instant scoring and actionable feedback to improve your application."
        },
        {
            icon: <CheckCircle2 className="h-10 w-10 text-primary" />,
            title: "4. Apply with Confidence",
            description: "Submit your application with optimized materials. Track your status in real-time through your applicant dashboard."
        }
    ];

    return (
        <div className="container py-12 md:py-24">
            <div className="mx-auto max-w-3xl text-center">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">How Forsty Works</h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    Your journey to the perfect job, supercharged by AI.
                </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                {steps.map((step, index) => (
                    <div key={index} className="flex flex-col items-center text-center">
                        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                            {step.icon}
                        </div>
                        <h3 className="text-xl font-bold">{step.title}</h3>
                        <p className="mt-2 text-muted-foreground">{step.description}</p>
                    </div>
                ))}
            </div>

            <div className="mt-20 rounded-2xl bg-muted/50 p-8 text-center md:p-12">
                <h2 className="text-2xl font-bold sm:text-3xl">Ready to start your career journey?</h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                    Join thousands of professionals who have found their dream jobs using Forsty's AI-powered platform.
                </p>
                <div className="mt-8 flex justify-center gap-4">
                    <Button size="lg" asChild>
                        <Link to="/jobs">Browse Jobs</Link>
                    </Button>
                    <Button size="lg" variant="outline" asChild>
                        <Link to="/register">Create Account</Link>
                    </Button>
                </div>
            </div>
        </div>
    );
};
