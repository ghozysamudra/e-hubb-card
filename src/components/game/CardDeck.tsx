"use client";

import { motion } from "framer-motion";
import { useSettings } from "@/lib/SettingsContext";

interface CardDeckProps {
    cardsRemaining: number;
    onDraw: () => void;
    disabled?: boolean;
}

export function CardDeck({ cardsRemaining, onDraw, disabled }: CardDeckProps) {
    const { t } = useSettings();
    const stackCards = Math.min(cardsRemaining, 3);

    if (cardsRemaining === 0) {
        return (
            <div className="w-full max-w-sm mx-auto aspect-[3/4] rounded-2xl border-2 border-dashed border-border flex items-center justify-center">
                <p className="text-muted-foreground text-center px-4">
                    {t.noMoreCards}
                </p>
            </div>
        );
    }

    return (
        <motion.button
            className="relative w-full max-w-sm mx-auto aspect-[3/4] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            onClick={onDraw}
            disabled={disabled}
            whileHover={{ scale: disabled ? 1 : 1.02 }}
            whileTap={{ scale: disabled ? 1 : 0.98 }}
        >
            {/* Stacked cards effect */}
            <div className="card-stack relative w-full h-full">
                {Array.from({ length: stackCards }).map((_, i) => (
                    <div
                        key={i}
                        className="card-stack-item rounded-2xl bg-gradient-to-br from-primary/80 to-primary shadow-lg border border-primary/20"
                        style={{
                            transform: `translateY(${(stackCards - 1 - i) * 4}px) scale(${1 - (stackCards - 1 - i) * 0.02})`,
                            zIndex: i,
                            opacity: 1 - (stackCards - 1 - i) * 0.15,
                        }}
                    />
                ))}

                {/* Top card content */}
                <div
                    className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/80 to-primary shadow-xl border border-primary/20 flex flex-col items-center justify-center text-primary-foreground"
                    style={{ zIndex: stackCards }}
                >
                    <div className="text-6xl mb-4">💝</div>
                    <p className="text-lg font-medium">{t.drawACard}</p>
                    <p className="text-sm opacity-75 mt-2">
                        {cardsRemaining} {t.cardsLeft}
                    </p>
                </div>
            </div>
        </motion.button>
    );
}
