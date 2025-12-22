"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import type { ConversationMessage, SessionContext, ViewMode } from "./types-v2";

interface PortfolioContextValue extends SessionContext {
  updateContext: (updates: Partial<SessionContext>) => void;
  addMessage: (message: ConversationMessage) => void;
  setView: (view: ViewMode) => void;
  markProjectViewed: (projectId: string) => void;
  markPuzzleAnswered: (puzzleId: string) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | undefined>(
  undefined
);

const initialContext: SessionContext = {
  viewedProjects: [],
  answeredPuzzles: [],
  currentView: "chat",
  conversationHistory: [],
  userPreferences: {
    skipPuzzles: false,
    preferTerminal: false,
  },
};

export function PortfolioProviderV2({
  children,
}: {
  children: React.ReactNode;
}) {
  const [context, setContext] = useState<SessionContext>(initialContext);

  const updateContext = useCallback((updates: Partial<SessionContext>) => {
    setContext((prev) => ({ ...prev, ...updates }));
  }, []);

  const addMessage = useCallback((message: ConversationMessage) => {
    setContext((prev) => ({
      ...prev,
      conversationHistory: [...prev.conversationHistory, message],
    }));
  }, []);

  const setView = useCallback((view: ViewMode) => {
    setContext((prev) => ({ ...prev, currentView: view }));
  }, []);

  const markProjectViewed = useCallback((projectId: string) => {
    setContext((prev) => ({
      ...prev,
      viewedProjects: prev.viewedProjects.includes(projectId)
        ? prev.viewedProjects
        : [...prev.viewedProjects, projectId],
    }));
  }, []);

  const markPuzzleAnswered = useCallback((puzzleId: string) => {
    setContext((prev) => ({
      ...prev,
      answeredPuzzles: prev.answeredPuzzles.includes(puzzleId)
        ? prev.answeredPuzzles
        : [...prev.answeredPuzzles, puzzleId],
    }));
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        ...context,
        updateContext,
        addMessage,
        setView,
        markProjectViewed,
        markPuzzleAnswered,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolioV2() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolioV2 must be used within PortfolioProviderV2");
  }
  return context;
}
