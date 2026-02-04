"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useGame } from "@/lib/GameContext";
import { useSettings } from "@/lib/SettingsContext";
import {
    Card,
    CardDeck,
    TurnIndicator,
    GameControls,
} from "@/components/game";

export default function GamePage() {
    const router = useRouter();
    const { t } = useSettings();
    const {
        deck,
        activeCard,
        currentTurn,
        isDeckFinished,
        isFlipped,
        shuffleDeck,
        drawCard,
        flipCard,
        nextTurn,
        endSession,
    } = useGame();

    // Initialize deck on mount if empty
    useEffect(() => {
        if (deck.length === 0 && !isDeckFinished) {
            shuffleDeck();
        }
    }, [deck.length, isDeckFinished, shuffleDeck]);

    // Redirect when deck is finished
    useEffect(() => {
        if (isDeckFinished) {
            router.push("/complete");
        }
    }, [isDeckFinished, router]);

    const handleEndSession = () => {
        endSession();
        router.push("/");
    };

    return (
        <main className="min-h-screen flex flex-col px-4 py-6 max-w-lg mx-auto">
            {/* Header */}
            <header className="text-center mb-4">
                <h1 className="text-xl font-semibold text-foreground">{t.appName}</h1>
                <p className="text-sm text-muted-foreground">
                    {deck.length} {t.cardsRemaining}
                </p>
            </header>

            {/* Turn Indicator */}
            <TurnIndicator currentTurn={currentTurn} />

            {/* Game Area */}
            <div className="flex-1 flex flex-col justify-center py-6">
                <AnimatePresence mode="wait">
                    {activeCard ? (
                        <motion.div
                            key="active-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                        >
                            <Card card={activeCard} isFlipped={isFlipped} onFlip={flipCard} />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="deck"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                        >
                            <CardDeck
                                cardsRemaining={deck.length}
                                onDraw={drawCard}
                                disabled={false}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="mt-auto pb-4">
                <GameControls
                    onNextTurn={nextTurn}
                    onEndSession={handleEndSession}
                    showNextTurn={activeCard !== null && isFlipped}
                />
            </div>
        </main>
    );
}
