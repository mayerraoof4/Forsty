import { Logo } from "../common/Logo";
import { Link } from "react-router-dom";

export const Footer = () => {
    return (
        <footer className="border-t bg-muted/30">
            <div className="container px-4 py-12 md:px-6">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    <div className="space-y-4">
                        <Logo />
                        <p className="text-sm text-muted-foreground">
                            AI-powered hiring platform for the modern age. Fair, fast, and futuristic.
                        </p>
                    </div>
                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Product</h3>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><a href="/#how-it-works" className="hover:text-primary">How it Works</a></li>
                            <li><a href="/#features" className="hover:text-primary">Features</a></li>
                            <li><Link to="/jobs" className="hover:text-primary">Browse Jobs</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Company</h3>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
                            <li><Link to="/companies" className="hover:text-primary">Companies</Link></li>
                            <li><Link to="/about#contact" className="hover:text-primary">Contact</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Legal</h3>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><Link to="/legal" className="hover:text-primary">Privacy Policy</Link></li>
                            <li><Link to="/legal" className="hover:text-primary">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
                    © {new Date().getFullYear()} Forsty Inc. All rights reserved.
                </div>
            </div>
        </footer>
    );
};
