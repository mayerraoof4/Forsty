import { Leaf } from "lucide-react";
import { Link } from "react-router-dom";

export const Logo = () => {
    return (
        <Link to="/" className="flex items-center gap-2 group">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg transition-transform group-hover:scale-105">
                <Leaf className="h-6 w-6 text-white" />
                <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">
                Forsty
            </span>
        </Link>
    );
};
