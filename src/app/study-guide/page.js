"use client";

import { Book, CheckCircle, Clock, Target, Trophy, TrendingUp, ArrowRight, PlayCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import Title from "@/components/reuseable/Title";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { learningData } from "@/lib/learningData";

const StudyGuide = () => {
  const router = useRouter();

  const curriculum = [
    {
      phase: 1,
      title: "Foundation Building",
      description: "Master the core web technologies",
      topics: learningData.filter(t => ["html-basics", "react-hooks"].includes(t.id)),
      estimatedTime: "2-3 weeks"
    },
    {
      phase: 2,
      title: "Framework Mastery",
      description: "Deep dive into modern frameworks",
      topics: learningData.filter(t => ["nextjs-basics"].includes(t.id)),
      estimatedTime: "1-2 weeks"
    },
    {
      phase: 3,
      title: "Performance & Best Practices",
      description: "Optimize and productionize your skills",
      topics: learningData.filter(t => ["performance-opt", "api-handling"].includes(t.id)),
      estimatedTime: "1-2 weeks"
    }
  ];

  const getProgressBadge = (topicId) => {
    // Mock progress - replace with actual user data when available
    const progressMap = {
      "html-basics": 100,
      "react-hooks": 60,
      "nextjs-basics": 30,
      "performance-opt": 0,
      "api-handling": 0
    };
    const progress = progressMap[topicId] || 0;

    if (progress >= 100) return <Badge className="bg-green-600"><CheckCircle className="h-3 w-3 mr-1" />Completed</Badge>;
    if (progress > 0) return <Badge variant="secondary">{progress}% Complete</Badge>;
    return <Badge variant="outline">Not Started</Badge>;
  };

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Header Section */}
      <section className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Study Guide
            </h1>
            <p className="text-muted-foreground">
              Follow this structured learning path to master frontend development
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push("/learn")}
            >
              <Book className="h-4 w-4 mr-2" />
              Browse All Topics
            </Button>
            <Button
              size="sm"
              onClick={() => router.push("/quiz")}
            >
              Test Knowledge
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Progress Overview */}
      <section className="mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5" />
              Your Learning Progress
            </CardTitle>
            <CardDescription>Track your journey through the curriculum</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <Target className="h-8 w-8 text-blue-500" />
                <div>
                  <p className="text-2xl font-bold">5</p>
                  <p className="text-sm text-muted-foreground">Total Topics</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <CheckCircle className="h-8 w-8 text-green-500" />
                <div>
                  <p className="text-2xl font-bold">1</p>
                  <p className="text-sm text-muted-foreground">Completed</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <Clock className="h-8 w-8 text-purple-500" />
                <div>
                  <p className="text-2xl font-bold">4-7</p>
                  <p className="text-sm text-muted-foreground">Weeks Est.</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <TrendingUp className="h-8 w-8 text-orange-500" />
                <div>
                  <p className="text-2xl font-bold">38%</p>
                  <p className="text-sm text-muted-foreground">Overall Progress</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Learning Phases */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-6">Learning Path</h2>
        <div className="space-y-6">
          {curriculum.map((phase, phaseIndex) => (
            <Card key={phase.phase} className="border-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Badge variant="default" className="text-sm">
                      Phase {phase.phase}
                    </Badge>
                    <CardTitle className="text-xl">{phase.title}</CardTitle>
                  </div>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {phase.estimatedTime}
                  </p>
                </div>
                <CardDescription>{phase.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {phase.topics.map((topic) => (
                    <div
                      key={topic.id}
                      className="p-4 rounded-lg border bg-card hover:shadow-md transition-all cursor-pointer"
                      onClick={() => router.push(`/learn/${topic.id}`)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold">{topic.title}</h4>
                          <p className="text-xs text-muted-foreground">{topic.topic}</p>
                        </div>
                        {getProgressBadge(topic.id)}
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {topic.description}
                      </p>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all"
                          style={{
                            width: topic.id === "html-basics" ? "100%" :
                                   topic.id === "react-hooks" ? "60%" :
                                   topic.id === "nextjs-basics" ? "30%" : "0%"
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Next Steps */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PlayCircle className="h-5 w-5" />
              What&apos;s Next?
            </CardTitle>
            <CardDescription>Continue your learning journey</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <Separator />
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <Book className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">Continue React Hooks</p>
                    <p className="text-sm text-muted-foreground">60% complete - 2 sections remaining</p>
                  </div>
                </div>
                <Button size="sm" variant="outline" onClick={() => router.push("/learn/react-hooks")}>
                  Resume
                </Button>
              </div>
              <Separator />
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                    <Book className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium">Start Next.js Fundamentals</p>
                    <p className="text-sm text-muted-foreground">30% complete - learn App Router</p>
                  </div>
                </div>
                <Button size="sm" variant="outline" onClick={() => router.push("/learn/nextjs-basics")}>
                  Continue
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
};

export default StudyGuide;
