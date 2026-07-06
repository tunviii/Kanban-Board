import { useMemo, useState } from "react";
import {
  closestCorners,
  DndContext,
  DragOverlay,
  PointerSensor,
  type DragEndEvent,
  type DragStartEvent,
  useSensor,
  useSensors
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import type { BoardData } from "../types/board";
import Column from "./Column";
import Card from "./Card";

interface Props {
  board: BoardData;
  onBoardChange: (board: BoardData) => void;
}

function findCardLocation(board: BoardData, cardId: string) {
  for (let columnIndex = 0; columnIndex < board.columns.length; columnIndex += 1) {
    const cardIndex = board.columns[columnIndex].cards.findIndex((card) => card.id === cardId);

    if (cardIndex >= 0) {
      return {
        columnIndex,
        cardIndex,
        columnId: board.columns[columnIndex].id,
        card: board.columns[columnIndex].cards[cardIndex]
      };
    }
  }

  return null;
}

function moveCard(board: BoardData, activeCardId: string, overId: string) {
  const activeLocation = findCardLocation(board, activeCardId);
  if (!activeLocation) {
    return board;
  }

  const overCardLocation = findCardLocation(board, overId);
  const overColumnIndex = board.columns.findIndex((column) => column.id === overId);
  const targetColumnIndex = overCardLocation?.columnIndex ?? overColumnIndex;

  if (targetColumnIndex < 0) {
    return board;
  }

  const sourceColumn = board.columns[activeLocation.columnIndex];
  const targetColumn = board.columns[targetColumnIndex];

  if (activeLocation.columnIndex === targetColumnIndex && overCardLocation) {
    const nextCards = arrayMove(sourceColumn.cards, activeLocation.cardIndex, overCardLocation.cardIndex);

    return {
      columns: board.columns.map((column, index) =>
        index === activeLocation.columnIndex ? { ...column, cards: nextCards } : column
      )
    };
  }

  const sourceCards = sourceColumn.cards.filter((card) => card.id !== activeCardId);
  const nextTargetCards = [...targetColumn.cards];
  const insertionIndex = overCardLocation ? overCardLocation.cardIndex : nextTargetCards.length;

  nextTargetCards.splice(insertionIndex, 0, activeLocation.card);

  return {
    columns: board.columns.map((column, index) => {
      if (index === activeLocation.columnIndex) {
        return { ...column, cards: sourceCards };
      }

      if (index === targetColumnIndex) {
        return { ...column, cards: nextTargetCards };
      }

      return column;
    })
  };
}

function createCardId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `card-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function createColumnId(title: string) {
  const slug = title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `${slug || "column"}-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;
}

export default function Board({ board, onBoardChange }: Props) {
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const activeCard = useMemo(() => {
    if (!activeCardId) {
      return null;
    }

    const location = findCardLocation(board, activeCardId);

    if (!location) {
      return null;
    }

    return {
      card: location.card,
      columnId: location.columnId
    };
  }, [activeCardId, board]);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveCardId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    setActiveCardId(null);

    if (!over || active.id === over.id) {
      return;
    }

    const nextBoard = moveCard(board, String(active.id), String(over.id));
    if (nextBoard !== board) {
      onBoardChange(nextBoard);
    }
  };

  const handleDragCancel = () => {
    setActiveCardId(null);
  };

  const handleEditCard = (cardId: string, currentTitle: string) => {
    const nextTitle = window.prompt("Edit card title", currentTitle)?.trim();

    if (!nextTitle || nextTitle === currentTitle) {
      return;
    }

    onBoardChange({
      columns: board.columns.map((column) => ({
        ...column,
        cards: column.cards.map((card) => (card.id === cardId ? { ...card, title: nextTitle } : card))
      }))
    });
  };

  const handleDeleteCard = (cardId: string) => {
    const confirmed = window.confirm("Delete this card?");

    if (!confirmed) {
      return;
    }

    onBoardChange({
      columns: board.columns.map((column) => ({
        ...column,
        cards: column.cards.filter((card) => card.id !== cardId)
      }))
    });
  };

  const handleAddCard = (columnId: string) => {
    const nextTitle = window.prompt("New card title");

    if (!nextTitle) {
      return;
    }

    const trimmedTitle = nextTitle.trim();

    if (!trimmedTitle) {
      return;
    }

    onBoardChange({
      columns: board.columns.map((column) =>
        column.id === columnId
          ? {
              ...column,
              cards: [...column.cards, { id: createCardId(), title: trimmedTitle }]
            }
          : column
      )
    });
  };

  const handleAddColumn = () => {
    const nextTitle = window.prompt("New column title");

    if (!nextTitle) {
      return;
    }

    const trimmedTitle = nextTitle.trim();

    if (!trimmedTitle) {
      return;
    }

    onBoardChange({
      columns: [
        ...board.columns,
        {
          id: createColumnId(trimmedTitle),
          title: trimmedTitle,
          cards: []
        }
      ]
    });
  };

  const handleDeleteColumn = (columnId: string, columnTitle: string) => {
    const confirmed = window.confirm(`Delete the \"${columnTitle}\" column and all of its cards?`);

    if (!confirmed) {
      return;
    }

    onBoardChange({
      columns: board.columns.filter((column) => column.id !== columnId)
    });
  };

  return (
    <DndContext
      collisionDetection={closestCorners}
      onDragCancel={handleDragCancel}
      onDragEnd={handleDragEnd}
      onDragStart={handleDragStart}
      sensors={sensors}
    >
      <div className="board__toolbar">
        <button type="button" className="board__add-column" onClick={handleAddColumn}>
          Add Column
        </button>
      </div>

      <div className="board">
        {board.columns.map((column) => (
          <Column
            key={column.id}
            column={column}
            onAddCard={handleAddCard}
            onDeleteColumn={handleDeleteColumn}
            onEditCard={handleEditCard}
            onDeleteCard={handleDeleteCard}
          />
        ))}
      </div>

      <DragOverlay>
        {activeCard ? (
          <Card card={activeCard.card} columnId={activeCard.columnId} isOverlay />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}