"use client";

import { use } from "react";
import { ArrowLeft, CheckCircle2, Code, AlertTriangle, BookOpen, Zap } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { learningData } from "@/lib/learningData";

export default function ModulePage({ params }) {
  const resolvedParams = use(params);
  const currentModule = learningData.find(m => m.id === resolvedParams.id);

  if (!currentModule) {
    notFound();
  }

  const isCompleted = false;

  const handleMarkComplete = () => {
    console.log("Mark module as complete");
  };

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Link
        href="/learn"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Modules
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <div className="bg-blue-100 dark:bg-blue-900/40 rounded-lg w-10 h-10 flex items-center justify-center">
            <BookOpen className="h-5 w-5 text-blue-600" />
          </div>
          <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
            {currentModule.topic}
          </Badge>
          {isCompleted && (
            <Badge className="bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              Completed
            </Badge>
          )}
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-3">{currentModule.title}</h1>
        <p className="text-muted-foreground text-lg">{currentModule.description}</p>
      </div>

      {/* Content Sections */}
      <div className="space-y-6">
        {currentModule.sections.map((section, index) => (
          <div key={index}>
            {/* Section Header */}
            <div className="flex gap-4 mb-4">
              <div className="bg-primary text-primary-foreground rounded-lg w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                {index + 1}
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold mb-2">{section.title}</h2>
                <p className="text-muted-foreground">{section.explanation}</p>
              </div>
            </div>

            {/* Code Example */}
            {section.codeExample && (
              <Card className="mb-4">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <div className="bg-amber-100 dark:bg-amber-900/40 rounded w-8 h-8 flex items-center justify-center">
                      <Code className="h-4 w-4 text-amber-600" />
                    </div>
                    <span className="font-semibold">Code Example</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <pre className="bg-secondary rounded-lg p-4 overflow-x-auto">
                    <code className="text-sm">{section.codeExample}</code>
                  </pre>
                </CardContent>
              </Card>
            )}

            {/* Common Mistakes */}
            {section.commonMistakes && (
              <Card className="mb-4 border-red-200 dark:border-red-900">
                <CardHeader className="pb-3 bg-red-50 dark:bg-red-950/30">
                  <div className="flex items-center gap-2">
                    <div className="bg-red-100 dark:bg-red-900/40 rounded w-8 h-8 flex items-center justify-center">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                    </div>
                    <span className="font-semibold text-red-700 dark:text-red-300">Common Mistake</span>
                  </div>
                </CardHeader>
                <CardContent className="pt-3">
                  <p className="text-red-700 dark:text-red-200">{section.commonMistakes}</p>
                </CardContent>
              </Card>
            )}
          </div>
        ))}
      </div>

      {/* Footer Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8 pt-6 border-t">
        <Button variant="outline" asChild>
          <Link href="/learn">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Learning
          </Link>
        </Button>
        <Button
          onClick={handleMarkComplete}
          disabled={isCompleted}
          className={isCompleted ? "bg-green-600 hover:bg-green-700" : ""}
        >
          {isCompleted ? (
            <><CheckCircle2 className="h-4 w-4 mr-2" /> Completed</>
          ) : (
            <><Zap className="h-4 w-4 mr-2" /> Mark as Complete</>
          )}
        </Button>
      </div>
    </main>
  );
}
