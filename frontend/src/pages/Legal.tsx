export const Legal = () => {
    return (
        <div className="container py-12 md:py-24">
            <div className="mx-auto max-w-3xl">
                <h1 className="mb-8 text-4xl font-bold tracking-tight">Legal Information</h1>

                <div className="space-y-12">
                    <section>
                        <h2 className="mb-4 text-2xl font-semibold">Privacy Policy</h2>
                        <div className="prose prose-gray dark:prose-invert max-w-none">
                            <p className="text-muted-foreground">
                                Last updated: {new Date().toLocaleDateString()}
                            </p>
                            <p className="mt-4">
                                At Forsty, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclosure, and safeguard your information when you visit our website job-board-ai.com, including any other media form, media channel, mobile website, or mobile application related or connected thereto.
                            </p>
                            <h3 className="mt-6 text-xl font-medium">Collection of Data</h3>
                            <p className="mt-2">
                                We collect personal data that you voluntarily provide to us when you register on the website, express an interest in obtaining information about us or our products and services, when you participate in activities on the website, or otherwise when you contact us.
                            </p>
                            <ul className="mt-2 list-disc pl-6">
                                <li>Personal Data (Name, Email, etc.)</li>
                                <li>Derivative Data (IP address, Browser type, etc.)</li>
                                <li>Financial Data (Data related to payment method)</li>
                            </ul>
                        </div>
                    </section>

                    <div className="h-px bg-border" />

                    <section>
                        <h2 className="mb-4 text-2xl font-semibold">Terms of Service</h2>
                        <div className="prose prose-gray dark:prose-invert max-w-none">
                            <p className="text-muted-foreground">
                                Last updated: {new Date().toLocaleDateString()}
                            </p>
                            <p className="mt-4">
                                These Terms of Service ("Terms") govern your access to and use of Forsty services, including our various websites, SMS, APIs, email notifications, applications, buttons, and widgets (the "Services" or "Forsty"), and any information, text, graphics, photos or other materials uploaded, downloaded or appearing on the Services (collectively referred to as "Content").
                            </p>
                            <h3 className="mt-6 text-xl font-medium">1. Who May Use the Services</h3>
                            <p className="mt-2">
                                You may use the Services only if you agree to form a binding contract with Forsty and are not a person barred from receiving services under the laws of the applicable jurisdiction. In any case, you must be at least 13 years old to use the Services.
                            </p>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};
