"use client";

import { ArrowRight, Brain, Code, GraduationCap, Hourglass, PlayCircle, Target, TrendingUp, Trophy, CheckCircle, Sparkles, NotepadText, NotebookPen } from "lucide-react";
import { useRouter } from "next/navigation";
import Title from "@/components/reuseable/Title";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import StatsCard from "@/components/dashboard/StatsCard";
import DashCard from "@/components/dashboard/DashCard";


export default function Home() {
  const router = useRouter();

  const stats = [
    { title: "Quizzes Taken", value: 12, description: "Number of quizzes you've completed", icon: <Trophy className="h-5 w-5" /> },
    { title: "Average Score", value: "85%", description: "Your average score across all quizzes", icon: <TrendingUp className="h-5 w-5" /> },
    { title: "Topics Mastered", value: 5, description: "Number of topics you've mastered", icon: <GraduationCap className="h-5 w-5" /> },
    { title: "Time Spent", value: "15h", description: "Total time spent on the platform", icon: <Hourglass className="h-5 w-5" /> },
  ];

  const quickActions = [
    // {
    //   title: "Start Quiz",
    //   description: "Test your knowledge",
    //   icon: <NotebookPen className="h-6 w-6" />,
    //   href: "/quiz",
    //   color: "bg-blue-500 hover:bg-blue-600"
    // },
    {
      title: "Practice",
      description: "Hands-on exercises",
      icon: <Code className="h-6 w-6" />,
      href: "/practice",
      color: "bg-green-500 hover:bg-green-600"
    },
    {
      title: "Mock Interview",
      description: "Simulate real interviews",
      icon: <Brain className="h-6 w-6" />,
      href: "/mock-interview",
      color: "bg-purple-500 hover:bg-purple-600"
    },
    {
      title: "Study Guide",
      description: "Structured learning",
      icon: <GraduationCap className="h-6 w-6" />,
      href: "/study-guide",
      color: "bg-orange-500 hover:bg-orange-600"
    },
  ];

  const recommendations = [
    {
      title: "Start with Fundamentals",
      description: "Master JavaScript basics before diving into frameworks",
      icon: <Sparkles className="h-6 w-6 text-blue-500" />,
      action: "Begin Learning",
      href: "/learn"
    },
    {
      title: "Track Your Progress",
      description: "Monitor your improvement with detailed analytics",
      icon: <CheckCircle className="h-6 w-6 text-green-500" />,
      action: "View Dashboard",
      href: "/dashboard"
    },
    {
      title: "Join Challenges",
      description: "Compete in weekly coding challenges",
      icon: <Target className="h-6 w-6 text-purple-500" />,
      action: "View Challenges",
      href: "/challenges"
    }
  ];

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="mb-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Welcome to FrontPrep
            </h1>
            <p className="text-lg text-muted-foreground mb-6 max-w-xl">
              Your ultimate platform for frontend developer interview preparation.
              Master coding concepts, practice problems, and ace your next interview.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                className="gap-2"
                onClick={() => router.push("/quiz")}
              >
                Start Quiz
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => router.push("/learn")}
              >
                Explore Learning Paths
              </Button>
            </div>
          </div>
          <div className="hidden md:block flex-1">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
              <Sparkles className="h-12 w-12 mb-4" />
              <h3 className="text-xl font-bold mb-2">Ready to level up?</h3>
              <p className="text-blue-100">
                Join thousands of developers preparing for their dream roles
              </p>
            </div>
          </div>
        </div>
      </section>



      {/* Stats Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Your Progress</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatsCard
              key={index}
              title={stat.title}
              icon={stat.icon}
              value={stat.value}
              description={stat.description}
            />
          ))}
        </div>
      </section>

            {/* Quick Actions */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActions.map((action, index) => (
            <Card
              key={index}
              className="cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 border-2 hover:border-transparent"
              onClick={() => router.push(action.href)}
            >
              <CardContent className="p-6">
                <div className={`${action.color} rounded-lg w-12 h-12 flex items-center justify-center text-white mb-4 transition-colors`}>
                  {action.icon}
                </div>
                <h3 className="font-semibold text-lg mb-1">{action.title}</h3>
                <p className="text-sm text-muted-foreground">{action.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Recommendations */}
      {/* <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Recommended For You</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map((rec, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  {rec.icon}
                  <CardTitle className="text-lg">{rec.title}</CardTitle>
                </div>
                <CardDescription>{rec.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => router.push(rec.href)}
                >
                  {rec.action}
                  <ArrowRight className="ml-2 h-3 w-3" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section> */}

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PlayCircle className="h-5 w-5" />
            Recent Activity
          </CardTitle>
          <CardDescription>Track your learning journey</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center gap-4 py-8 text-muted-foreground">
            <Hourglass className="w-12 h-12 opacity-40" />
            <div className="text-center">
              <p className="text-lg font-medium mb-2">No recent activity yet</p>
              <p className="text-sm">
                Complete quizzes, practice sessions, and lessons to track your learning progress
              </p>
            </div>
            <Button
              variant="default"
              size="sm"
              className="mt-4"
              onClick={() => router.push("/quiz")}
            >
              Start Your First Quiz
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
