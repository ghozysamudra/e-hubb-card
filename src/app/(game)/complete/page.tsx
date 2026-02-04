"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useGame } from "@/lib/GameContext";
import { useSettings } from "@/lib/SettingsContext";

export default function CompletePage() {
    const { drawnCards, resetGame } = useGame();
    const { t } = useSettings();

    // Calculate stats
    const totalCards = drawnCards.length;
    const questionCount = drawnCards.filter((c) => c.type === "question").length;
    const actionCount = drawnCards.filter((c) => c.type === "action").length;
    const minigameCount = drawnCards.filter((c) => c.type === "minigame").length;

    return (
        <main className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center max-w-md"
            >
                {/* Celebration Icon */}
                <motion.div
                    initial={{ scale: 0.5 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
                    className="text-7xl mb-6"
                >
                    🎉
                </motion.div>

                {/* Title */}
                <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
                    {t.sessionComplete}
                </h1>

                {/* Message */}
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                    {t.blessingMessage}
                </p>

                {/* Stats */}
                {totalCards > 0 && (
                    <div className="bg-card border border-border rounded-2xl p-6 mb-8 shadow-sm">
                        <h2 className="text-sm font-medium text-muted-foreground mb-4">
                            {t.sessionSummary}
                        </h2>
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <div className="text-2xl font-bold text-question">
                                    {questionCount}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                    {t.questions}
                                </div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-action">
                                    {actionCount}
                                </div>
                                <div className="text-xs text-muted-foreground">{t.actions}</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-minigame">
                                    {minigameCount}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                    {t.minigames}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Actions */}
                <div className="space-y-3">
                    <Link
                        href="/game"
                        onClick={() => resetGame()}
                        className="w-full inline-flex items-center justify-center bg-primary text-primary-foreground py-4 px-6 rounded-xl font-semibold text-lg shadow-lg hover:bg-primary/90 active:scale-[0.98] transition-all"
                    >
                        {t.playAgain}
                    </Link>

                    <Link
                        href="/"
                        className="w-full inline-flex items-center justify-center bg-transparent border border-border text-muted-foreground py-3 px-6 rounded-xl font-medium hover:bg-muted transition-colors"
                    >
                        {t.backToHome}
                    </Link>
                </div>
            </motion.div>
        </main>
    );
}
