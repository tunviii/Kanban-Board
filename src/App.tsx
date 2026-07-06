import { useEffect, useState } from "react";
import "./App.css";

import Board from "./components/Board";
import { initialBoard } from "./data/initialBoard";
import { LayoutGrid } from "lucide-react";
import type { BoardData } from "./types/board";

const BOARD_STORAGE_KEY = "kaban-board";

function loadBoard(): BoardData {
  if (typeof window === "undefined") {
    return initialBoard;
  }

  try {
    const savedBoard = window.localStorage.getItem(BOARD_STORAGE_KEY);

    if (!savedBoard) {
      return initialBoard;
    }

    return JSON.parse(savedBoard) as BoardData;
  } catch {
    return initialBoard;
  }
}

function App() {
  const [board, setBoard] = useState<BoardData>(() => loadBoard());

  useEffect(() => {
    window.localStorage.setItem(BOARD_STORAGE_KEY, JSON.stringify(board));
  }, [board]);

  const totalCards = board.columns.reduce((count, column) => count + column.cards.length, 0);

  return (
    <main className="app-shell">
      <section className="hero">
        <div className="hero__copy">
          <h1>Kanban Board</h1>
          <p>
            Organize work across stages, drag cards between lanes, and keep the board in motion.
          </p>
        </div>

        <div className="hero__stats" aria-label="Board summary">
          <div className="stat">
            <span className="stat__label">Columns</span>
            <strong>{board.columns.length}</strong>
          </div>
          <div className="stat">
            <span className="stat__label">Cards</span>
            <strong>{totalCards}</strong>
          </div>
          <div className="stat stat--accent">
            <LayoutGrid size={18} />
            <span>Drag and drop enabled</span>
          </div>
        </div>
      </section>

      <Board board={board} onBoardChange={setBoard} />
    </main>
  );
}

export default App;