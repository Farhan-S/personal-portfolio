"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { GeminiController } from "@/lib/gemini-controller";
import { usePortfolioV2 } from "@/lib/portfolio-context-v2";
import type { GeminiResponse } from "@/lib/types-v2";
import { AlertCircle, Code2, FolderGit2, Send, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface ChatInterfaceProps {
  onIntentReceived: (response: GeminiResponse) => void;
}

const QUICK_ACTIONS = [
  { label: "Projects", icon: FolderGit2, prompt: "Show me your projects" },
  {
    label: "Architecture",
    icon: Code2,
    prompt: "Explain your architecture decisions",
  },
  {
    label: "Mistakes",
    icon: AlertCircle,
    prompt: "Tell me about mistakes you made",
  },
  { label: "Best Work", icon: Sparkles, prompt: "What is your best project?" },
];

interface ChatInterfaceProps {
  onIntentReceived: (response: GeminiResponse) => void;
}

export function ChatInterface({ onIntentReceived }: ChatInterfaceProps) {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const context = usePortfolioV2();
  const controllerRef = useRef<GeminiController | null>(null);

  // Initialize controller
  useEffect(() => {
    controllerRef.current = new GeminiController(context);
  }, []);

  // Update controller context when session changes
  useEffect(() => {
    if (controllerRef.current) {
      controllerRef.current.updateSessionContext(context);
    }
  }, [context]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [context.conversationHistory]);

  const handleSend = async (messageOverride?: string) => {
    const messageToSend = messageOverride || input.trim();
    if (!messageToSend || isLoading || !controllerRef.current) return;

    if (!messageOverride) {
      setInput("");
    }
    setIsLoading(true);

    // Add user message to history
    context.addMessage({
      role: "user",
      content: messageToSend,
      timestamp: new Date(),
    });

    try {
      // Get Gemini response
      const response = await controllerRef.current.processUserInput(
        messageToSend
      );

      // Add assistant message to history
      context.addMessage({
        role: "assistant",
        content: response.content?.text || "",
        timestamp: new Date(),
        intent: response.intent,
      });

      // Notify parent of intent
      onIntentReceived(response);
    } catch (error) {
      console.error("Error processing message:", error);

      context.addMessage({
        role: "assistant",
        content:
          "I encountered an error processing your request. Please try again.",
        timestamp: new Date(),
      });
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Messages */}
      <ScrollArea className="flex-1 px-4 py-6" ref={scrollRef}>
        <div className="space-y-4 max-w-xl">
          {context.conversationHistory.length === 0 && (
            <div className="text-muted-foreground space-y-6">
              <div className="py-4 space-y-2">
                <p className="text-sm font-mono">Start exploring.</p>
                <p className="text-xs font-mono opacity-60">
                  Click a tool or ask anything
                </p>
              </div>

              {/* Quick Action Tools */}
              <div className="grid grid-cols-2 gap-2">
                {QUICK_ACTIONS.map((action) => {
                  const Icon = action.icon;
                  return (
                    <Button
                      key={action.label}
                      variant="outline"
                      className="h-auto flex-col items-start p-3 text-left hover:bg-muted/50"
                      onClick={() => handleSend(action.prompt)}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className="w-3.5 h-3.5" />
                        <span className="text-xs font-mono font-medium">
                          {action.label}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground font-mono opacity-60">
                        {action.prompt}
                      </p>
                    </Button>
                  );
                })}
              </div>
            </div>
          )}

          {context.conversationHistory.map((message, idx) => (
            <div
              key={idx}
              className={`flex ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] ${
                  message.role === "user"
                    ? "bg-foreground text-background px-3 py-2 rounded-lg"
                    : "text-foreground"
                }`}
              >
                <p className="text-sm font-mono leading-relaxed whitespace-pre-line">
                  {message.content}
                </p>
                {message.role === "assistant" && message.intent && (
                  <p className="text-xs text-muted-foreground mt-2 font-mono opacity-50">
                    [{message.intent}]
                  </p>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="text-muted-foreground">
                <div className="flex gap-1">
                  <div
                    className="w-1.5 h-1.5 bg-foreground/40 rounded-full animate-bounce"
                    style={{ animationDelay: "0ms" }}
                  />
                  <div
                    className="w-1.5 h-1.5 bg-foreground/40 rounded-full animate-bounce"
                    style={{ animationDelay: "150ms" }}
                  />
                  <div
                    className="w-1.5 h-1.5 bg-foreground/40 rounded-full animate-bounce"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="border-t p-4 bg-background">
        <div className="flex gap-2">
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            placeholder="ask anything..."
            disabled={isLoading}
            className="flex-1 font-mono text-sm border-0 bg-muted/50 focus-visible:ring-1"
          />
          <Button
            onClick={() => handleSend()}
            disabled={isLoading || !input.trim()}
            size="icon"
            variant="ghost"
            className="h-10 w-10"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
