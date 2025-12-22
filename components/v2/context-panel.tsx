"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ProjectNode } from "@/lib/types-v2";
import { Code2, FileText, MessageSquare } from "lucide-react";
import { ArchitectureView } from "./architecture-view";
import { MistakesView } from "./mistakes-view";
import { ProjectView } from "./project-view";
import { TradeoffsView } from "./tradeoffs-view";

interface ContextPanelProps {
  project: ProjectNode | null;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function ContextPanel({
  project,
  activeTab,
  onTabChange,
}: ContextPanelProps) {
  if (!project) {
    return (
      <div className="h-full flex items-center justify-center p-8">
        <div className="max-w-md text-center space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-mono font-medium">
              Engineering Portfolio
            </h2>
            <p className="text-sm text-muted-foreground font-mono">
              AI-driven exploration system
            </p>
          </div>

          <div className="space-y-3 text-left">
            <div className="flex items-start gap-3 p-3 rounded-lg border bg-card/50">
              <MessageSquare className="w-4 h-4 mt-0.5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium font-mono">Ask questions</p>
                <p className="text-xs text-muted-foreground">
                  Try: &quot;Show me your best project&quot;
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg border bg-card/50">
              <Code2 className="w-4 h-4 mt-0.5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium font-mono">
                  Explore architecture
                </p>
                <p className="text-xs text-muted-foreground">
                  Try: &quot;Explain your architecture decisions&quot;
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg border bg-card/50">
              <FileText className="w-4 h-4 mt-0.5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium font-mono">
                  Learn from mistakes
                </p>
                <p className="text-xs text-muted-foreground">
                  Try: &quot;What mistakes did you make?&quot;
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <p className="text-xs text-muted-foreground font-mono">
              This isn&apos;t a chatbot. It&apos;s a decision engine.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <Tabs
        value={activeTab}
        onValueChange={onTabChange}
        className="flex-1 flex flex-col"
      >
        <div className="border-b px-6 pt-4">
          <TabsList className="w-full justify-start bg-transparent p-0 h-auto border-0">
            <TabsTrigger
              value="overview"
              className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none font-mono text-xs"
            >
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="architecture"
              className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none font-mono text-xs"
            >
              Architecture
            </TabsTrigger>
            <TabsTrigger
              value="tradeoffs"
              className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none font-mono text-xs"
            >
              Tradeoffs
            </TabsTrigger>
            <TabsTrigger
              value="mistakes"
              className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none font-mono text-xs"
            >
              Mistakes
            </TabsTrigger>
          </TabsList>
        </div>

        <div className="flex-1 overflow-auto">
          <TabsContent value="overview" className="h-full m-0">
            <ProjectView project={project} />
          </TabsContent>

          <TabsContent value="architecture" className="h-full m-0">
            <ArchitectureView project={project} />
          </TabsContent>

          <TabsContent value="tradeoffs" className="h-full m-0">
            <TradeoffsView project={project} />
          </TabsContent>

          <TabsContent value="mistakes" className="h-full m-0">
            <MistakesView project={project} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
