import { GameState } from "@/types/game";

const STORAGE_KEY = "e-hubb-game-state";

export function saveGameState(state: GameState): void {
    if (typeof window === "undefined") return;
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
        console.error("Failed to save game state:", error);
    }
}

export function loadGameState(): GameState | null {
    if (typeof window === "undefined") return null;
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return null;
        return JSON.parse(saved) as GameState;
    } catch (error) {
        console.error("Failed to load game state:", error);
        return null;
    }
}

export function clearGameState(): void {
    if (typeof window === "undefined") return;
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error("Failed to clear game state:", error);
    }
}
