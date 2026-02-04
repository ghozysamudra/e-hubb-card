"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSettings } from "@/lib/SettingsContext";

interface GameControlsProps {
    onNextTurn: () => void;
    onEndSession: () => void;
    showNextTurn: boolean;
}

export function GameControls({
    onNextTurn,
    onEndSession,
    showNextTurn,
}: GameControlsProps) {
    const { t } = useSettings();
    const [showConfirm, setShowConfirm] = useState(false);

    const handleEndClick = () => {
        setShowConfirm(true);
    };

    const handleConfirmEnd = () => {
        setShowConfirm(false);
        onEndSession();
    };

    const handleCancelEnd = () => {
        setShowConfirm(false);
    };

    return (
        <div className="flex flex-col gap-3 w-full max-w-sm mx-auto">
            <AnimatePresence mode="wait">
                {showNextTurn && (
                    <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="w-full bg-primary text-primary-foreground py-4 px-6 rounded-xl font-semibold text-lg shadow-lg hover:bg-primary/90 active:scale-[0.98] transition-all"
                        onClick={onNextTurn}
                    >
                        {t.nextTurn}
                    </motion.button>
                )}
            </AnimatePresence>

            {!showConfirm ? (
                <button
                    className="w-full bg-transparent border border-border text-muted-foreground py-3 px-6 rounded-xl font-medium hover:bg-muted transition-colors"
                    onClick={handleEndClick}
                >
                    {t.endSession}
                </button>
            ) : (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-card border border-border rounded-xl p-4 shadow-lg"
                >
                    <p className="text-center text-card-foreground mb-4">
                        {t.endSessionConfirm}
                    </p>
                    <div className="flex gap-3">
                        <button
                            className="flex-1 bg-muted text-muted-foreground py-2.5 px-4 rounded-lg font-medium hover:bg-muted/80 transition-colors"
                            onClick={handleCancelEnd}
                        >
                            {t.cancel}
                        </button>
                        <button
                            className="flex-1 bg-red-500/10 text-red-600 py-2.5 px-4 rounded-lg font-medium hover:bg-red-500/20 transition-colors"
                            onClick={handleConfirmEnd}
                        >
                            {t.endSession}
                        </button>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
