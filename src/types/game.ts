export type CardType = "question" | "action" | "minigame";

export interface Card {
    id: string;
    type: CardType;
    content: string;
    category?: string;
    isIslamicSafe: boolean;
}

export type Turn = "spouseA" | "spouseB";

export interface GameState {
    deck: Card[];
    drawnCards: Card[];
    activeCard: Card | null;
    currentTurn: Turn;
    isDeckFinished: boolean;
    isFlipped: boolean;
}

export interface GameActions {
    shuffleDeck: () => void;
    drawCard: () => void;
    flipCard: () => void;
    nextTurn: () => void;
    resetGame: () => void;
    endSession: () => void;
}
