import { cn } from "../../utils/cn";
import { motion } from "framer-motion";

interface PageContainerProps {
    children: React.ReactNode;
    className?: string;
    width?: "default" | "narrow" | "wide";
}

export const PageContainer = ({
    children,
    className,
    width = "default",
    ...props
}: PageContainerProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className={cn(
                "container mx-auto px-4 py-8 md:px-6 md:py-12",
                {
                    "max-w-7xl": width === "default",
                    "max-w-3xl": width === "narrow",
                    "max-w-screen-2xl": width === "wide",
                },
                className
            )}
            {...props}
        >
            {children}
        </motion.div>
    );
};
