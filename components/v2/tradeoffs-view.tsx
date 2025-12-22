"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import type { ProjectNode } from "@/lib/types-v2";

interface TradeoffsViewProps {
  project: ProjectNode;
}

export function TradeoffsView({ project }: TradeoffsViewProps) {
  return (
    <ScrollArea className="h-full">
      <div className="space-y-6 p-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            Engineering Tradeoffs
          </h2>
          <p className="text-muted-foreground mt-2">
            Decisions made and their consequences
          </p>
        </div>

        <Separator />

        <div className="grid gap-6">
          {project.tradeoffs.map((tradeoff) => (
            <Card key={tradeoff.id}>
              <CardHeader>
                <CardTitle className="text-base">Context</CardTitle>
                <CardDescription>{tradeoff.context}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium mb-2">Decision Made:</p>
                  <p className="text-sm text-foreground font-medium">
                    {tradeoff.choice}
                  </p>
                </div>

                <Separator />

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium mb-2 text-green-600 dark:text-green-400">
                      Gained
                    </p>
                    <ul className="space-y-1">
                      {tradeoff.gained.map((item, idx) => (
                        <li
                          key={idx}
                          className="text-sm flex items-start gap-2"
                        >
                          <span className="text-green-600 dark:text-green-400">
                            +
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-sm font-medium mb-2 text-red-600 dark:text-red-400">
                      Sacrificed
                    </p>
                    <ul className="space-y-1">
                      {tradeoff.sacrificed.map((item, idx) => (
                        <li
                          key={idx}
                          className="text-sm flex items-start gap-2"
                        >
                          <span className="text-red-600 dark:text-red-400">
                            −
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Separator />

                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-sm font-medium mb-1">Would Change If:</p>
                  <p className="text-sm text-muted-foreground italic">
                    {tradeoff.wouldChangeIf}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </ScrollArea>
  );
}
