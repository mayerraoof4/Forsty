import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "../ui/button";
import { Logo } from "../common/Logo";
import { cn } from "../../utils/cn";
import { useAuthStore } from "../../store/authStore";

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const { user, logout } = useAuthStore();

    const navLinks = [
        { name: "Jobs", path: "/jobs" },
        { name: "Companies", path: "/companies" },
        { name: "How it Works", path: "/#how-it-works" },
    ];

    const isActive = (path: string) => location.pathname === path;

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between px-4 md:px-6">
                <Logo />

                {/* Desktop Nav */}
                <div className="hidden md:flex md:items-center md:gap-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-primary",
                                isActive(link.path)
                                    ? "text-primary"
                                    : "text-muted-foreground"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <div className="hidden md:flex md:items-center md:gap-4">
                    {user ? (
                        <div className="flex items-center gap-4">
                            <Button variant="ghost" onClick={() => logout()}>
                                Log out
                            </Button>
                            <Button asChild>
                                <Link to="/app">Dashboard</Link>
                            </Button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Button variant="ghost" asChild>
                                <Link to="/login">Log in</Link>
                            </Button>
                            <Button variant="premium" asChild>
                                <Link to="/register">Get Started</Link>
                            </Button>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="flex items-center justify-center p-2 text-muted-foreground md:hidden"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="border-b bg-background p-4 md:hidden">
                    <div className="flex flex-col space-y-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="flex flex-col gap-2 pt-4">
                            <Button variant="ghost" asChild className="justify-start">
                                <Link to="/login">Log in</Link>
                            </Button>
                            <Button variant="default" asChild className="justify-start">
                                <Link to="/register">Get Started</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};
