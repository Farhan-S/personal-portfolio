"use client";

import { Badge } from "@/components/ui/badge";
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

interface ArchitectureViewProps {
  project: ProjectNode;
}

export function ArchitectureView({ project }: ArchitectureViewProps) {
  return (
    <ScrollArea className="h-full">
      <div className="space-y-6 p-6">
        {/* Overview */}
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            System Architecture
          </h2>
          <p className="text-muted-foreground mt-2">
            {project.architecture.overview}
          </p>
        </div>

        <Separator />

        {/* Components */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Components</h3>
          <div className="grid gap-4">
            {project.architecture.components.map((component, idx) => (
              <Card key={idx}>
                <CardHeader>
                  <CardTitle className="text-base">{component.name}</CardTitle>
                  <CardDescription>{component.purpose}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-sm font-medium mb-2">Technologies:</p>
                    <div className="flex flex-wrap gap-2">
                      {component.tech.map((tech) => (
                        <Badge key={tech} variant="outline">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1">Rationale:</p>
                    <p className="text-sm text-muted-foreground">
                      {component.rationale}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Separator />

        {/* Technical Decisions */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Key Technical Decisions</h3>
          <div className="grid gap-4">
            {project.architecture.decisions.map((decision, idx) => (
              <Card key={idx}>
                <CardHeader>
                  <CardTitle className="text-base">
                    {decision.question}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-sm font-medium mb-2">
                      Options Considered:
                    </p>
                    <ul className="space-y-1">
                      {decision.options.map((option, optIdx) => (
                        <li
                          key={optIdx}
                          className={`text-sm flex items-center gap-2 ${
                            option === decision.chosen
                              ? "font-medium text-foreground"
                              : "text-muted-foreground"
                          }`}
                        >
                          {option === decision.chosen ? "→" : "○"} {option}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1">Reasoning:</p>
                    <p className="text-sm text-muted-foreground">
                      {decision.reasoning}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1">Tradeoff:</p>
                    <p className="text-sm text-muted-foreground italic">
                      {decision.tradeoff}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </ScrollArea>
  );
}
