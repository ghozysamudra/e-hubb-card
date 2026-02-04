"use client";

import {
    createContext,
    useContext,
    useState,
    useEffect,
    ReactNode,
    useCallback,
} from "react";
import {
    Locale,
    translations,
    Translations,
    cardTranslations,
    categoryKeyMap,
} from "./translations";

type Theme = "light" | "dark" | "system";

interface SettingsContextType {
    locale: Locale;
    theme: Theme;
    resolvedTheme: "light" | "dark";
    t: Translations;
    setLocale: (locale: Locale) => void;
    setTheme: (theme: Theme) => void;
    getCardContent: (cardId: string) => string;
    getCategoryName: (category: string) => string;
}

const SettingsContext = createContext<SettingsContextType | null>(null);

const LOCALE_KEY = "e-hubb-locale";
const THEME_KEY = "e-hubb-theme";

export function SettingsProvider({ children }: { children: ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>("id"); // Indonesian default
    const [theme, setThemeState] = useState<Theme>("system");
    const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("light");
    const [mounted, setMounted] = useState(false);

    // Load saved preferences
    useEffect(() => {
        const savedLocale = localStorage.getItem(LOCALE_KEY) as Locale | null;
        const savedTheme = localStorage.getItem(THEME_KEY) as Theme | null;

        if (savedLocale && (savedLocale === "id" || savedLocale === "en")) {
            setLocaleState(savedLocale);
        }
        if (savedTheme && ["light", "dark", "system"].includes(savedTheme)) {
            setThemeState(savedTheme);
        }
        setMounted(true);
    }, []);

    // Handle theme changes
    useEffect(() => {
        if (!mounted) return;

        const updateTheme = () => {
            let resolved: "light" | "dark";

            if (theme === "system") {
                resolved = window.matchMedia("(prefers-color-scheme: dark)").matches
                    ? "dark"
                    : "light";
            } else {
                resolved = theme;
            }

            setResolvedTheme(resolved);

            // Apply to document
            if (resolved === "dark") {
                document.documentElement.classList.add("dark");
            } else {
                document.documentElement.classList.remove("dark");
            }
        };

        updateTheme();

        // Listen for system theme changes
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        mediaQuery.addEventListener("change", updateTheme);

        return () => mediaQuery.removeEventListener("change", updateTheme);
    }, [theme, mounted]);

    const setLocale = useCallback((newLocale: Locale) => {
        setLocaleState(newLocale);
        localStorage.setItem(LOCALE_KEY, newLocale);
    }, []);

    const setTheme = useCallback((newTheme: Theme) => {
        setThemeState(newTheme);
        localStorage.setItem(THEME_KEY, newTheme);
    }, []);

    const getCardContent = useCallback(
        (cardId: string): string => {
            return cardTranslations[locale][cardId] || cardId;
        },
        [locale]
    );

    const getCategoryName = useCallback(
        (category: string): string => {
            const key = categoryKeyMap[category];
            if (key) {
                return translations[locale][key];
            }
            return category;
        },
        [locale]
    );

    const value: SettingsContextType = {
        locale,
        theme,
        resolvedTheme,
        t: translations[locale],
        setLocale,
        setTheme,
        getCardContent,
        getCategoryName,
    };

    // Avoid hydration mismatch
    if (!mounted) {
        return (
            <SettingsContext.Provider
                value={{
                    ...value,
                    t: translations.id,
                    resolvedTheme: "light",
                }}
            >
                {children}
            </SettingsContext.Provider>
        );
    }

    return (
        <SettingsContext.Provider value={value}>
            {children}
        </SettingsContext.Provider>
    );
}

export function useSettings(): SettingsContextType {
    const context = useContext(SettingsContext);
    if (!context) {
        throw new Error("useSettings must be used within a SettingsProvider");
    }
    return context;
}
