import { CheckCircle2, Circle, Clock } from "lucide-react";
import { cn } from "../../utils/cn";

export type ApplicationStatus = "applied" | "ai_review" | "hr_review" | "interview" | "offer" | "rejected";

interface StatusStepperProps {
    currentStatus: ApplicationStatus;
}

const steps: { status: ApplicationStatus; label: string }[] = [
    { status: "applied", label: "Applied" },
    { status: "ai_review", label: "AI Review" },
    { status: "hr_review", label: "HR Review" },
    { status: "interview", label: "Interview" },
    { status: "offer", label: "Offer" },
];

export const StatusStepper = ({ currentStatus }: StatusStepperProps) => {
    const currentIndex = steps.findIndex((s) => s.status === currentStatus);
    const isRejected = currentStatus === "rejected";

    return (
        <div className="w-full">
            <div className="relative flex justify-between">
                {/* Connector Line */}
                <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 px-4">
                    <div className="h-0.5 w-full bg-muted" />
                    <div
                        className={cn("absolute top-1/2 left-0 h-0.5 -translate-y-1/2 bg-primary transition-all duration-500", isRejected ? "bg-red-500" : "bg-primary")}
                        style={{ width: `${(currentIndex / (steps.length - 1)) * 100}%` }}
                    />
                </div>

                {steps.map((step, index) => {
                    const isCompleted = index <= currentIndex;
                    const isCurrent = index === currentIndex;

                    return (
                        <div key={step.status} className="relative z-10 flex flex-col items-center gap-2">
                            <div
                                className={cn(
                                    "flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors duration-300 bg-background",
                                    isCompleted
                                        ? "border-primary bg-primary text-primary-foreground"
                                        : "border-muted text-muted-foreground",
                                    isCurrent && "ring-4 ring-primary/20",
                                    isRejected && isCompleted && "border-red-500 bg-red-500"
                                )}
                            >
                                {isCompleted ? (
                                    isCurrent && step.status !== "offer" ? <Clock className="h-4 w-4 animate-pulse" /> : <CheckCircle2 className="h-4 w-4" />
                                ) : (
                                    <Circle className="h-4 w-4" />
                                )}
                            </div>
                            <span className={cn(
                                "hidden sm:block text-xs font-medium",
                                isCompleted ? "text-foreground" : "text-muted-foreground",
                                isRejected && isCompleted && "text-red-600"
                            )}>
                                {step.label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
