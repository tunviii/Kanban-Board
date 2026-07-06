import { GripVertical, PencilLine, Trash2 } from "lucide-react";
import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";
import type { PointerEvent } from "react";
import type { Card as CardType } from "../types/board";

const COLUMN_STYLES: Record<
  string,
  { badgeLabel: string; badgeClassName: string; cardClassName: string }
> = {
  todo: {
    badgeLabel: "Todo",
    badgeClassName: "card__badge--todo",
    cardClassName: "card--todo"
  },
  progress: {
    badgeLabel: "In Progress",
    badgeClassName: "card__badge--progress",
    cardClassName: "card--progress"
  },
  review: {
    badgeLabel: "Review",
    badgeClassName: "card__badge--review",
    cardClassName: "card--review"
  },
  done: {
    badgeLabel: "Done",
    badgeClassName: "card__badge--done",
    cardClassName: "card--done"
  }
};

interface Props {
  card: CardType;
  columnId: string;
  onEditCard?: (cardId: string, currentTitle: string) => void;
  onDeleteCard?: (cardId: string) => void;
  isOverlay?: boolean;
}

export default function Card({ card, columnId, onEditCard, onDeleteCard, isOverlay = false }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: card.id
  });

  const styles = COLUMN_STYLES[columnId] ?? {
    badgeLabel: columnId,
    badgeClassName: "card__badge--default",
    cardClassName: "card--default"
  };

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  };

  const stopDragFromButton = (event: PointerEvent<HTMLButtonElement>) => {
    event.stopPropagation();
  };

  return (
    <article
      ref={setNodeRef}
      className={`card ${styles.cardClassName}${isOverlay ? " card--overlay" : ""}${isDragging ? " card--dragging" : ""}`}
      style={style}
      {...attributes}
      {...listeners}
    >
      <div className="card__topline">
        <span className={`card__badge ${styles.badgeClassName}`}>{styles.badgeLabel}</span>

        {!isOverlay ? (
          <div className="card__actions">
            <button
              type="button"
              className="card__icon-button"
              aria-label={`Edit ${card.title}`}
              onClick={() => onEditCard?.(card.id, card.title)}
              onPointerDown={stopDragFromButton}
            >
              <PencilLine size={14} />
            </button>
            <button
              type="button"
              className="card__icon-button"
              aria-label={`Delete ${card.title}`}
              onClick={() => onDeleteCard?.(card.id)}
              onPointerDown={stopDragFromButton}
            >
              <Trash2 size={14} />
            </button>
          </div>
        ) : null}
      </div>

      <div className="card__content">
        <GripVertical size={16} />
        <span>{card.title}</span>
      </div>
    </article>
  );
}
