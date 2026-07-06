import { Trash2 } from "lucide-react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { Column as ColumnType } from "../types/board";
import Card from "./Card";

const COLUMN_ACCENTS: Record<string, { label: string; className: string }> = {
  todo: { label: "Todo", className: "column__badge--todo" },
  progress: { label: "In Progress", className: "column__badge--progress" },
  review: { label: "Review", className: "column__badge--review" },
  done: { label: "Done", className: "column__badge--done" }
};

interface Props {
  column: ColumnType;
  onAddCard: (columnId: string) => void;
  onDeleteColumn: (columnId: string, columnTitle: string) => void;
  onEditCard: (cardId: string, currentTitle: string) => void;
  onDeleteCard: (cardId: string) => void;
}

export default function Column({ column, onAddCard, onDeleteColumn, onEditCard, onDeleteCard }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });
  const accent = COLUMN_ACCENTS[column.id] ?? { label: column.title, className: "column__badge--default" };

  return (
    <section
      ref={setNodeRef}
      className={`column${isOver ? " column--over" : ""}`}
    >
      <header className="column__header">
        <div>
          <span className={`column__badge ${accent.className}`}>{accent.label}</span>
          <h2>{column.title}</h2>
          <p>{column.cards.length} cards</p>
        </div>

        <button
          type="button"
          className="column__menu"
          aria-label={`Delete ${column.title} column`}
          onClick={() => onDeleteColumn(column.id, column.title)}
        >
          <Trash2 size={16} />
        </button>

      </header>

      <SortableContext items={column.cards.map((card) => card.id)} strategy={verticalListSortingStrategy}>
        <div className="cards">
          {column.cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              columnId={column.id}
              onEditCard={onEditCard}
              onDeleteCard={onDeleteCard}
            />
          ))}
        </div>
      </SortableContext>

      <button type="button" className="column__action" onClick={() => onAddCard(column.id)}>
        Add card
      </button>
    </section>
  );
}
