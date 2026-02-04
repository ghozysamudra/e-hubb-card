"use client";

import { motion } from "framer-motion";
import { Turn } from "@/types/game";
import { useSettings } from "@/lib/SettingsContext";

interface TurnIndicatorProps {
    currentTurn: Turn;
}

export function TurnIndicator({ currentTurn }: TurnIndicatorProps) {
    const { t } = useSettings();
    const isSpouseA = currentTurn === "spouseA";

    return (
        <div className="flex items-center justify-center gap-2 py-4">
            <motion.div
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${isSpouseA
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                animate={{ scale: isSpouseA ? 1.05 : 1 }}
                transition={{ type: "spring", stiffness: 300 }}
            >
                <span className="text-lg">👤</span>
                <span className="font-medium">{t.spouseA}</span>
            </motion.div>

            <span className="text-muted-foreground">•</span>

            <motion.div
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${!isSpouseA
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                animate={{ scale: !isSpouseA ? 1.05 : 1 }}
                transition={{ type: "spring", stiffness: 300 }}
            >
                <span className="text-lg">👤</span>
                <span className="font-medium">{t.spouseB}</span>
            </motion.div>
        </div>
    );
}
