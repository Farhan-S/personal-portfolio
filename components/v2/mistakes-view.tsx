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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ProjectNode } from "@/lib/types-v2";

interface MistakesViewProps {
  project: ProjectNode;
}

export function MistakesView({ project }: MistakesViewProps) {
  return (
    <ScrollArea className="h-full">
      <div className="space-y-6 p-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            Mistakes & Learnings
          </h2>
          <p className="text-muted-foreground mt-2">
            Real problems encountered and lessons learned
          </p>
        </div>

        <Separator />

        <div className="grid gap-6">
          {project.mistakes.map((mistake, idx) => (
            <Card key={mistake.id}>
              <CardHeader>
                <CardTitle className="text-base">What Went Wrong</CardTitle>
                <CardDescription>{mistake.what}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium mb-1">Why It Happened:</p>
                  <p className="text-sm text-muted-foreground">{mistake.why}</p>
                </div>

                <Separator />

                <div>
                  <p className="text-sm font-medium mb-1">Impact:</p>
                  <p className="text-sm text-muted-foreground">
                    {mistake.impact}
                  </p>
                </div>

                <Separator />

                <div>
                  <p className="text-sm font-medium mb-1">What I Learned:</p>
                  <p className="text-sm text-foreground">{mistake.learned}</p>
                </div>

                {mistake.code && (
                  <>
                    <Separator />
                    <Tabs defaultValue="before" className="w-full">
                      <TabsList className="w-full">
                        <TabsTrigger value="before" className="flex-1">
                          Before
                        </TabsTrigger>
                        <TabsTrigger value="after" className="flex-1">
                          After
                        </TabsTrigger>
                      </TabsList>
                      <TabsContent value="before" className="mt-4">
                        <pre className="bg-muted p-4 rounded-lg text-xs overflow-x-auto">
                          <code>{mistake.code.before}</code>
                        </pre>
                      </TabsContent>
                      <TabsContent value="after" className="mt-4">
                        <pre className="bg-muted p-4 rounded-lg text-xs overflow-x-auto">
                          <code>{mistake.code.after}</code>
                        </pre>
                        <p className="text-sm text-muted-foreground mt-3">
                          {mistake.code.explanation}
                        </p>
                      </TabsContent>
                    </Tabs>
                  </>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </ScrollArea>
  );
}
