"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSettings } from "@/lib/SettingsContext";

export default function ModeSelectionPage() {
    const router = useRouter();
    const { t } = useSettings();

    const handleSameDevice = () => {
        router.push("/game");
    };

    return (
        <main className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center max-w-md w-full"
            >
                {/* Back Link */}
                <Link
                    href="/"
                    className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground mb-8 transition-colors"
                >
                    ← {t.back}
                </Link>

                {/* Title */}
                <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
                    {t.choosePlayMode}
                </h1>
                <p className="text-muted-foreground mb-10">{t.howToPlay}</p>

                {/* Mode Options */}
                <div className="space-y-4">
                    {/* Same Device - Primary Option */}
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleSameDevice}
                        className="w-full bg-card border-2 border-primary text-card-foreground rounded-2xl p-6 text-left shadow-lg hover:shadow-xl transition-shadow"
                    >
                        <div className="flex items-start gap-4">
                            <div className="text-4xl">📱</div>
                            <div>
                                <h2 className="text-xl font-semibold mb-1">{t.sameDevice}</h2>
                                <p className="text-muted-foreground text-sm">
                                    {t.sameDeviceDesc}
                                </p>
                            </div>
                        </div>
                        <div className="mt-4 inline-flex items-center gap-1 text-primary font-medium text-sm">
                            {t.startPlaying} →
                        </div>
                    </motion.button>

                    {/* Online Mode - Coming Soon */}
                    <div className="w-full bg-muted/50 border border-border text-muted-foreground rounded-2xl p-6 text-left opacity-60 cursor-not-allowed">
                        <div className="flex items-start gap-4">
                            <div className="text-4xl grayscale">🌐</div>
                            <div>
                                <h2 className="text-xl font-semibold mb-1">
                                    {t.onlineMode}
                                    <span className="ml-2 text-xs bg-muted px-2 py-0.5 rounded-full font-normal">
                                        {t.comingSoon}
                                    </span>
                                </h2>
                                <p className="text-sm">{t.onlineModeDesc}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </main>
    );
}
