"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useSettings } from "@/lib/SettingsContext";

export default function LandingPage() {
    const { t } = useSettings();

    return (
        <main className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center max-w-lg"
            >
                {/* Logo/Icon */}
                <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
                    className="text-7xl mb-6"
                >
                    💝
                </motion.div>

                {/* Title */}
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
                    {t.appName}
                </h1>

                {/* Subtitle */}
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                    {t.appDescription}
                </p>

                {/* Features */}
                <div className="flex flex-wrap justify-center gap-3 mb-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-muted rounded-full text-sm text-muted-foreground">
                        ❓ {t.featureQuestions}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-muted rounded-full text-sm text-muted-foreground">
                        ✨ {t.featureActions}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-muted rounded-full text-sm text-muted-foreground">
                        🎮 {t.featureMinigames}
                    </span>
                </div>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    <Link
                        href="/mode"
                        className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:bg-primary/90 active:scale-[0.98] transition-all"
                    >
                        {t.startPlaying}
                    </Link>
                </motion.div>

                {/* Footer note */}
                <p className="mt-12 text-sm text-muted-foreground/70">
                    {t.designedWithLove}
                </p>
            </motion.div>
        </main>
    );
}
