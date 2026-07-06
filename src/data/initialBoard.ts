import type { BoardData } from "../types/board";

export const initialBoard: BoardData = {
  columns: [
    {
      id: "todo",
      title: "Todo",
      cards: [
        {
          id: "1",
          title: "Learn React"
        },
        {
          id: "2",
          title: "Build Kanban Board"
        }
      ]
    },
    {
      id: "progress",
      title: "In Progress",
      cards: [
        {
          id: "3",
          title: "Design UI"
        }
      ]
    },
    {
      id: "done",
      title: "Done",
      cards: [
        {
          id: "4",
          title: "Setup Vite Project"
        }
      ]
    }
  ]
};