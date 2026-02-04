"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSettings } from "@/lib/SettingsContext";
import { Locale } from "@/lib/translations";

export function SettingsToggle() {
    const { locale, theme, resolvedTheme, t, setLocale, setTheme } = useSettings();
    const [isOpen, setIsOpen] = useState(false);

    const toggleOpen = () => setIsOpen(!isOpen);

    const handleLocaleChange = (newLocale: Locale) => {
        setLocale(newLocale);
    };

    const handleThemeChange = (newTheme: "light" | "dark" | "system") => {
        setTheme(newTheme);
    };

    return (
        <div className="fixed top-4 right-4 z-50">
            {/* Toggle Button */}
            <button
                onClick={toggleOpen}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-card border border-border shadow-lg hover:bg-accent transition-colors"
                aria-label="Settings"
            >
                <span className="text-lg">⚙️</span>
            </button>

            {/* Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-40"
                            onClick={() => setIsOpen(false)}
                        />

                        {/* Menu */}
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                            transition={{ duration: 0.15 }}
                            className="absolute right-0 mt-2 w-56 bg-card border border-border rounded-xl shadow-xl z-50 overflow-hidden"
                        >
                            {/* Language Section */}
                            <div className="p-3 border-b border-border">
                                <p className="text-xs font-medium text-muted-foreground mb-2">
                                    {t.language}
                                </p>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleLocaleChange("id")}
                                        className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${locale === "id"
                                                ? "bg-primary text-primary-foreground"
                                                : "bg-muted text-muted-foreground hover:bg-accent"
                                            }`}
                                    >
                                        🇮🇩 Indonesia
                                    </button>
                                    <button
                                        onClick={() => handleLocaleChange("en")}
                                        className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${locale === "en"
                                                ? "bg-primary text-primary-foreground"
                                                : "bg-muted text-muted-foreground hover:bg-accent"
                                            }`}
                                    >
                                        🇬🇧 English
                                    </button>
                                </div>
                            </div>

                            {/* Theme Section */}
                            <div className="p-3">
                                <p className="text-xs font-medium text-muted-foreground mb-2">
                                    {t.theme}
                                </p>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleThemeChange("light")}
                                        className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${theme === "light"
                                                ? "bg-primary text-primary-foreground"
                                                : "bg-muted text-muted-foreground hover:bg-accent"
                                            }`}
                                    >
                                        ☀️ {t.lightTheme}
                                    </button>
                                    <button
                                        onClick={() => handleThemeChange("dark")}
                                        className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${theme === "dark"
                                                ? "bg-primary text-primary-foreground"
                                                : "bg-muted text-muted-foreground hover:bg-accent"
                                            }`}
                                    >
                                        🌙 {t.darkTheme}
                                    </button>
                                </div>
                                <button
                                    onClick={() => handleThemeChange("system")}
                                    className={`w-full mt-2 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${theme === "system"
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-muted text-muted-foreground hover:bg-accent"
                                        }`}
                                >
                                    💻 {t.systemTheme}
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
