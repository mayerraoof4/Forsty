import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap, TrendingUp, Users, Sparkles } from "lucide-react";

export const Landing = () => {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative overflow-hidden pt-16 md:pt-24 lg:pt-32 pb-16">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
                <div className="container px-4 md:px-6">
                    <div className="flex flex-col items-center text-center space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary mb-4">
                                ✨ The Future of Hiring is Here
                            </div>
                            <h1 className="text-4xl font-extrabold tracking-tight lg:text-6xl max-w-4xl mx-auto bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                                AI-Powered Hiring Starts <span className="text-primary block sm:inline">Here.</span>
                            </h1>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="mx-auto max-w-[700px] text-muted-foreground md:text-xl"
                        >
                            Automatically screen resumes, reduce bias, and hire the best talent 10x faster with Forsty's advanced AI engine.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="flex flex-col sm:flex-row items-center gap-4"
                        >
                            <Button size="lg" variant="premium" asChild className="h-12 px-8 text-lg">
                                <Link to="/jobs">Browse Jobs <ArrowRight className="ml-2 h-5 w-5" /></Link>
                            </Button>
                            <Button size="lg" variant="outline" asChild className="h-12 px-8 text-lg">
                                <Link to="/register">For HR / Recruiters</Link>
                            </Button>
                        </motion.div>

                        {/* Dashboard Preview / Abstract Visual */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 40 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="mt-12 w-full max-w-5xl rounded-2xl border bg-card/50 shadow-2xl backdrop-blur overflow-hidden"
                        >
                            <div className="aspect-[16/9] w-full bg-gradient-to-br from-muted/50 to-muted/10 relative flex items-center justify-center">
                                {/* Placeholder for dashboard screenshot or abstract UI */}
                                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/20 font-bold text-6xl select-none">
                                    FORSTY UI
                                </div>
                                {/* Abstract simplified UI elements */}
                                <div className="w-3/4 h-3/4 bg-background rounded-xl shadow-lg flex flex-col p-4 space-y-4">
                                    <div className="h-8 w-1/3 bg-muted rounded animate-pulse" />
                                    <div className="flex gap-4">
                                        <div className="w-1/4 h-32 bg-primary/10 rounded animate-pulse" />
                                        <div className="w-1/4 h-32 bg-secondary/20 rounded animate-pulse" />
                                        <div className="w-1/4 h-32 bg-accent/20 rounded animate-pulse" />
                                        <div className="w-1/4 h-32 bg-muted rounded animate-pulse" />
                                    </div>
                                    <div className="flex-1 bg-muted/30 rounded animate-pulse" />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* How it Works */}
            <section id="how-it-works" className="py-24 bg-muted/30">
                <div className="container px-4 md:px-6">
                    <div className="text-center mb-16 space-y-2">
                        <h2 className="text-3xl font-bold tracking-tight">How Forsty Works</h2>
                        <p className="text-muted-foreground text-lg">Simple steps to your next great hire or dream job.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { icon: Zap, title: "1. Create Profile", desc: "Sign up in seconds and upload your resume or post a job." },
                            { icon: Users, title: "2. AI Matching", desc: "Our AI engine analyzes skills and experience to find the perfect match." },
                            { icon: TrendingUp, title: "3. Fast Track", desc: "Get ranked, interviewed, and hired faster than ever." }
                        ].map((step, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl bg-background border shadow-sm"
                            >
                                <div className="p-4 rounded-full bg-primary/10 text-primary">
                                    <step.icon className="h-8 w-8" />
                                </div>
                                <h3 className="text-xl font-bold">{step.title}</h3>
                                <p className="text-muted-foreground">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Forsty Section */}
            <section id="features" className="py-24">
                <div className="container px-4 md:px-6">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                            Why Modern Hiring Teams Choose Forsty
                        </h2>
                        <p className="mx-auto max-w-[700px] text-lg text-muted-foreground">
                            We've reimagined the recruitment process to be faster, fairer, and more effective.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Card 1 */}
                        <div className="p-6 rounded-2xl bg-card border shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
                            <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                                <Zap className="h-6 w-6 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">10x Faster Screening</h3>
                            <p className="text-muted-foreground">
                                Automate resume parsing and initial screening to shortlist candidates in minutes, not days.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="p-6 rounded-2xl bg-card border shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
                            <div className="h-12 w-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                                <Sparkles className="h-6 w-6 text-purple-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">AI-Powered Precision</h3>
                            <p className="text-muted-foreground">
                                Advanced algorithms match candidates based on skills and potential, reducing unconscious bias.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="p-6 rounded-2xl bg-card border shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
                            <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                                <ShieldCheck className="h-6 w-6 text-green-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Secure & Reliable</h3>
                            <p className="text-muted-foreground">
                                Bank-grade encryption and data privacy compliance ensure your sensitive information is always protected.
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className="p-6 rounded-2xl bg-card border shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
                            <div className="h-12 w-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                                <TrendingUp className="h-6 w-6 text-orange-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Data-Driven Decisions</h3>
                            <p className="text-muted-foreground">
                                Make informed hiring choices with comprehensive analytics and performance insights.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};
