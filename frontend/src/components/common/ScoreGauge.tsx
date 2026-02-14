import { motion } from "framer-motion";

interface ScoreGaugeProps {
    score: number; // 0 to 100 or 0 to 10 (normalized to 100)
}

export const ScoreGauge = ({ score }: ScoreGaugeProps) => {
    // Normalize score to 0-100 if it's 0-10
    const normalizedScore = score <= 10 ? score * 10 : score;

    const circumference = 2 * Math.PI * 40; // radius 40
    const strokeDashoffset = circumference - (normalizedScore / 100) * circumference;

    const getColor = (s: number) => {
        if (s >= 80) return "text-emerald-500";
        if (s >= 50) return "text-amber-500";
        return "text-red-500";
    };

    return (
        <div className="relative flex items-center justify-center h-24 w-24">
            <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 100 100">
                {/* Background Circle */}
                <circle
                    cx="50"
                    cy="50"
                    r="40"
                    className="text-muted stroke-current"
                    strokeWidth="8"
                    fill="none"
                />
                {/* Progress Circle */}
                <motion.circle
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    cx="50"
                    cy="50"
                    r="40"
                    className={getColor(normalizedScore) + " stroke-current"}
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    style={{ strokeDasharray: circumference }}
                />
            </svg>
            <div className="absolute flex flex-col items-center">
                <span className="text-2xl font-bold">{score}</span>
                <span className="text-[10px] uppercase text-muted-foreground">Score</span>
            </div>
        </div>
    );
};
