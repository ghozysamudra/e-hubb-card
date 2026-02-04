"use client";

import {
    createContext,
    useContext,
    useReducer,
    useCallback,
    useEffect,
    ReactNode,
} from "react";
import { Card, GameState, GameActions, Turn } from "@/types/game";
import { cards as allCards } from "@/data/cards";
import { saveGameState, loadGameState, clearGameState } from "./storage";

// Fisher-Yates shuffle
function shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

type GameAction =
    | { type: "SHUFFLE_DECK" }
    | { type: "DRAW_CARD" }
    | { type: "FLIP_CARD" }
    | { type: "NEXT_TURN" }
    | { type: "RESET_GAME" }
    | { type: "END_SESSION" }
    | { type: "RESTORE_STATE"; payload: GameState };

const initialState: GameState = {
    deck: [],
    drawnCards: [],
    activeCard: null,
    currentTurn: "spouseA",
    isDeckFinished: false,
    isFlipped: false,
};

function gameReducer(state: GameState, action: GameAction): GameState {
    switch (action.type) {
        case "SHUFFLE_DECK":
            return {
                ...initialState,
                deck: shuffleArray(allCards),
                currentTurn: "spouseA",
            };

        case "DRAW_CARD": {
            if (state.deck.length === 0) {
                return { ...state, isDeckFinished: true };
            }
            const [nextCard, ...remainingDeck] = state.deck;
            return {
                ...state,
                deck: remainingDeck,
                activeCard: nextCard,
                isFlipped: false,
            };
        }

        case "FLIP_CARD":
            return { ...state, isFlipped: true };

        case "NEXT_TURN": {
            const nextTurn: Turn = state.currentTurn === "spouseA" ? "spouseB" : "spouseA";
            const newDrawnCards = state.activeCard
                ? [...state.drawnCards, state.activeCard]
                : state.drawnCards;
            return {
                ...state,
                drawnCards: newDrawnCards,
                activeCard: null,
                currentTurn: nextTurn,
                isFlipped: false,
            };
        }

        case "RESET_GAME":
            clearGameState();
            return {
                ...initialState,
                deck: shuffleArray(allCards),
            };

        case "END_SESSION":
            clearGameState();
            return initialState;

        case "RESTORE_STATE":
            return action.payload;

        default:
            return state;
    }
}

interface GameContextType extends GameState, GameActions { }

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(gameReducer, initialState);

    // Restore saved state on mount
    useEffect(() => {
        const saved = loadGameState();
        if (saved && saved.deck.length > 0) {
            dispatch({ type: "RESTORE_STATE", payload: saved });
        }
    }, []);

    // Save state on change
    useEffect(() => {
        if (state.deck.length > 0 || state.drawnCards.length > 0) {
            saveGameState(state);
        }
    }, [state]);

    const shuffleDeck = useCallback(() => {
        dispatch({ type: "SHUFFLE_DECK" });
    }, []);

    const drawCard = useCallback(() => {
        dispatch({ type: "DRAW_CARD" });
    }, []);

    const flipCard = useCallback(() => {
        dispatch({ type: "FLIP_CARD" });
    }, []);

    const nextTurn = useCallback(() => {
        dispatch({ type: "NEXT_TURN" });
    }, []);

    const resetGame = useCallback(() => {
        dispatch({ type: "RESET_GAME" });
    }, []);

    const endSession = useCallback(() => {
        dispatch({ type: "END_SESSION" });
    }, []);

    const value: GameContextType = {
        ...state,
        shuffleDeck,
        drawCard,
        flipCard,
        nextTurn,
        resetGame,
        endSession,
    };

    return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame(): GameContextType {
    const context = useContext(GameContext);
    if (!context) {
        throw new Error("useGame must be used within a GameProvider");
    }
    return context;
}
