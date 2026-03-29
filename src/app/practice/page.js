"use client";

import { Play, Code, Target, GitBranch, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const Practice = () => {
  const problemSets = [
    {
      id: 1,
      title: "JavaScript Basics",
      difficulty: "Beginner",
      problems: 12,
      completed: 8,
      icon: Code,
      color: "bg-blue-500"
    },
    {
      id: 2,
      title: "Array Methods",
      difficulty: "Intermediate",
      problems: 15,
      completed: 5,
      icon: Target,
      color: "bg-green-500"
    },
    {
      id: 3,
      title: "Algorithms",
      difficulty: "Advanced",
      problems: 20,
      completed: 3,
      icon: GitBranch,
      color: "bg-purple-500"
    },
    {
      id: 4,
      title: "Data Structures",
      difficulty: "Intermediate",
      problems: 18,
      completed: 10,
      icon: TrendingUp,
      color: "bg-orange-500"
    }
  ];

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Beginner": return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300";
      case "Intermediate": return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
      case "Advanced": return "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Practice Problems</h1>
        <p className="text-muted-foreground">
          Sharpen your coding skills with hands-on problems from basic to advanced.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total", value: "65" },
          { label: "Completed", value: "26" },
          { label: "Success Rate", value: "40%" },
          { label: "Streak", value: "7 days" }
        ].map((stat, i) => (
          <Card key={i}>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Problem Sets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {problemSets.map((set) => {
          const Icon = set.icon;
          const progressPercent = Math.round((set.completed / set.problems) * 100);

          return (
            <Card key={set.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className={`${set.color} rounded-lg w-10 h-10 flex items-center justify-center text-white`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <Badge className={getDifficultyColor(set.difficulty)}>
                    {set.difficulty}
                  </Badge>
                </div>

                <h3 className="font-semibold text-lg mb-2">{set.title}</h3>

                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">{set.completed}/{set.problems}</span>
                    <span className="font-medium">{progressPercent}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className={`${set.color} h-2 rounded-full transition-all`}
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                <Button className="w-full">
                  <Play className="h-4 w-4 mr-2" />
                  Start
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </main>
  );
};

export default Practice;
