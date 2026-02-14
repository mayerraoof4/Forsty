import { Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';

export const About = () => {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="bg-muted/30 py-20 text-center">
                <div className="container">
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">About Forsty</h1>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                        We are on a mission to revolutionize the hiring process using advanced AI technology.
                        Forsty bridges the gap between top talent and world-class companies.
                    </p>
                </div>
            </section>

            {/* Team Section */}
            <section className="container py-20" id="team">
                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-bold">Meet Our Team</h2>
                    <p className="mt-2 text-muted-foreground">The innovators behind the platform.</p>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {/* Team Member 1 */}
                    <div className="overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm">
                        <div className="aspect-square bg-muted">
                            {/* Placeholder for image */}
                            <div className="flex h-full w-full items-center justify-center text-muted-foreground">Photo</div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold">Sarah Chen</h3>
                            <p className="text-sm font-medium text-primary">CEO & Co-Founder</p>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Former HR Director with a passion for efficiency and fairness in hiring.
                            </p>
                        </div>
                    </div>

                    {/* Team Member 2 */}
                    <div className="overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm">
                        <div className="aspect-square bg-muted">
                            <div className="flex h-full w-full items-center justify-center text-muted-foreground">Photo</div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold">Michael Ross</h3>
                            <p className="text-sm font-medium text-primary">CTO</p>
                            <p className="mt-2 text-sm text-muted-foreground">
                                AI researcher dedicated to building unbiased and accurate evaluation models.
                            </p>
                        </div>
                    </div>

                    {/* Team Member 3 */}
                    <div className="overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm">
                        <div className="aspect-square bg-muted">
                            <div className="flex h-full w-full items-center justify-center text-muted-foreground">Photo</div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold">Jessica Lee</h3>
                            <p className="text-sm font-medium text-primary">Head of Product</p>
                            <p className="mt-2 text-sm text-muted-foreground">
                                UX expert focused on creating seamless experiences for applicants and recruiters.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="container py-20" id="contact">
                <div className="grid gap-12 lg:grid-cols-2">
                    <div>
                        <h2 className="text-3xl font-bold">Get in Touch</h2>
                        <p className="mt-4 text-muted-foreground">
                            Have questions about our platform? Need support? We're here to help.
                            Fill out the form or reach us via email or phone.
                        </p>

                        <div className="mt-8 space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                    <Mail className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-semibold">Email Us</h3>
                                    <p className="text-sm text-muted-foreground">support@forsty.ai</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                    <Phone className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-semibold">Call Us</h3>
                                    <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                    <MapPin className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-semibold">Visit Us</h3>
                                    <p className="text-sm text-muted-foreground">123 Tech Avenue, San Francisco, CA</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border bg-card p-8 shadow-sm">
                        <form className="space-y-6">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <label htmlFor="first-name" className="text-sm font-medium">First name</label>
                                    <Input id="first-name" placeholder="John" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="last-name" className="text-sm font-medium">Last name</label>
                                    <Input id="last-name" placeholder="Doe" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium">Email</label>
                                <Input id="email" type="email" placeholder="john@example.com" />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium">Message</label>
                                <Textarea id="message" placeholder="How can we help you?" className="min-h-[120px]" />
                            </div>
                            <Button className="w-full">Send Message</Button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};
