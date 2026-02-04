"use client";

import { motion } from "framer-motion";
import { Card as CardType } from "@/types/game";
import { useSettings } from "@/lib/SettingsContext";

interface CardProps {
    card: CardType;
    isFlipped: boolean;
    onFlip: () => void;
}

export function Card({ card, isFlipped, onFlip }: CardProps) {
    const { t, getCardContent, getCategoryName } = useSettings();

    const typeConfig = {
        question: {
            icon: "❓",
            label: t.questionLabel,
            colorClass: "bg-question",
        },
        action: {
            icon: "✨",
            label: t.actionLabel,
            colorClass: "bg-action",
        },
        minigame: {
            icon: "🎮",
            label: t.minigameLabel,
            colorClass: "bg-minigame",
        },
    };

    const config = typeConfig[card.type];
    const content = getCardContent(card.id);
    const category = card.category ? getCategoryName(card.category) : undefined;

    return (
        <div
            className="perspective-1000 w-full max-w-sm mx-auto cursor-pointer"
            onClick={!isFlipped ? onFlip : undefined}
        >
            <motion.div
                className="relative w-full aspect-[3/4] rounded-2xl"
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Card Back */}
                <div className="absolute inset-0 backface-hidden rounded-2xl bg-gradient-to-br from-primary/80 to-primary flex items-center justify-center shadow-xl border border-primary/20">
                    <div className="text-center text-primary-foreground">
                        <div className="text-6xl mb-4">💝</div>
                        <p className="text-lg font-medium opacity-90">{t.tapToReveal}</p>
                    </div>
                </div>

                {/* Card Front */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-card shadow-xl border border-border overflow-hidden">
                    {/* Type Badge */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                        <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium text-white ${config.colorClass}`}
                        >
                            <span>{config.icon}</span>
                            {config.label}
                        </span>
                        {category && (
                            <span className="text-xs text-muted-foreground">{category}</span>
                        )}
                    </div>

                    {/* Content */}
                    <div className="absolute inset-0 flex items-center justify-center p-8 pt-16">
                        <p className="text-xl sm:text-2xl text-center text-card-foreground leading-relaxed font-medium">
                            {content}
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
