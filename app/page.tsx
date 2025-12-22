'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { ChatInterface } from '@/components/v2/chat-interface';
import { ContextPanel } from '@/components/v2/context-panel';
import { usePortfolioV2 } from '@/lib/portfolio-context-v2';
import { knowledgeGraph } from '@/lib/knowledge-graph';
import type { GeminiResponse, ProjectNode } from '@/lib/types-v2';
import { Terminal } from 'lucide-react';
import Image from 'next/image';

export default function PortfolioV2Page() {
  const [currentProject, setCurrentProject] = useState<ProjectNode | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const context = usePortfolioV2();

  const handleIntentReceived = (response: GeminiResponse) => {
    // Handle different intents
    switch (response.intent) {
      case 'open_project':
        if (response.target && knowledgeGraph[response.target]) {
          setCurrentProject(knowledgeGraph[response.target]);
          setActiveTab('overview');
          context.markProjectViewed(response.target);
        }
        break;

      case 'show_architecture':
        if (response.target && knowledgeGraph[response.target]) {
          setCurrentProject(knowledgeGraph[response.target]);
          setActiveTab('architecture');
        } else if (currentProject) {
          setActiveTab('architecture');
        }
        break;

      case 'show_mistakes':
        if (response.target && knowledgeGraph[response.target]) {
          setCurrentProject(knowledgeGraph[response.target]);
          setActiveTab('mistakes');
        } else if (currentProject) {
          setActiveTab('mistakes');
        }
        break;

      case 'show_tradeoffs':
        if (response.target && knowledgeGraph[response.target]) {
          setCurrentProject(knowledgeGraph[response.target]);
          setActiveTab('tradeoffs');
        } else if (currentProject) {
          setActiveTab('tradeoffs');
        }
        break;

      case 'switch_context':
        if (response.view) {
          context.setView(response.view);
        }
        break;

      // Other intents handled by chat interface
      default:
        break;
    }
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Minimal Header */}
      <header className="border-b px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            {/* Profile Photo Placeholder */}
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center overflow-hidden">
              {/* Replace with your actual photo */}
              <Image
                src="/profile.jpg"
                alt="Farhan"
                width={40}
                height={40}
                className="object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <span className="text-sm font-medium hidden">F</span>
            </div>
            <div>
              <h1 className="font-mono text-sm font-medium">farhan</h1>
              <p className="text-xs text-muted-foreground font-mono">software engineer</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
            <Terminal className="w-3 h-3" />
            <span>ai-driven</span>
          </div>
        </div>
      </header>

      {/* Main Content - Clean Split */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full max-w-7xl mx-auto grid lg:grid-cols-[1fr,400px] xl:grid-cols-[1fr,480px]">
          {/* Left: Context Display */}
          <div className="border-r overflow-auto">
            <ContextPanel
              project={currentProject}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>

          {/* Right: Chat Interface */}
          <div className="flex flex-col bg-muted/10">
            <div className="border-b px-4 py-3 bg-background">
              <p className="text-xs font-mono text-muted-foreground">
                ask · explore · understand
              </p>
            </div>
            <div className="flex-1 overflow-hidden">
              <ChatInterface onIntentReceived={handleIntentReceived} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
