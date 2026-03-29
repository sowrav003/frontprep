"use client";

import { useState } from "react";
import { BookOpen, Zap, BarChart3, Clock, Award, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const Quiz = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", label: "All", count: 12 },
    { id: "beginner", label: "Beginner", count: 3 },
    { id: "intermediate", label: "Intermediate", count: 5 },
    { id: "advanced", label: "Advanced", count: 4 }
  ];

  const quizzes = [
    {
      id: 1,
      title: "JavaScript Fundamentals",
      category: "beginner",
      questions: 20,
      duration: "15 min",
      difficulty: "Beginner",
      attempts: 3,
      bestScore: 95,
      lastScore: 92,
      icon: BookOpen
    },
    {
      id: 2,
      title: "React Hooks",
      category: "intermediate",
      questions: 25,
      duration: "20 min",
      difficulty: "Intermediate",
      attempts: 5,
      bestScore: 88,
      lastScore: 85,
      icon: Zap
    },
    {
      id: 3,
      title: "Data Structures",
      category: "advanced",
      questions: 30,
      duration: "25 min",
      difficulty: "Advanced",
      attempts: 2,
      bestScore: 80,
      lastScore: 78,
      icon: BarChart3
    },
    {
      id: 4,
      title: "System Design",
      category: "advanced",
      questions: 15,
      duration: "30 min",
      difficulty: "Advanced",
      attempts: 1,
      bestScore: 75,
      lastScore: 75,
      icon: Clock
    }
  ];

  const filteredQuizzes = selectedCategory === "all"
    ? quizzes
    : quizzes.filter(q => q.category === selectedCategory);

  const getScoreColor = (score) => {
    if (score >= 90) return "text-green-600 dark:text-green-400";
    if (score >= 80) return "text-blue-600 dark:text-blue-400";
    return "text-orange-600 dark:text-orange-400";
  };

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Quiz Hub</h1>
        <p className="text-muted-foreground">
          Track your performance and master new topics with comprehensive quizzes.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Attempts</p>
              <p className="text-3xl font-bold">11</p>
            </div>
            <div className="bg-blue-100 dark:bg-blue-900/40 rounded-lg w-12 h-12 flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Average Score</p>
              <p className="text-3xl font-bold">85%</p>
            </div>
            <div className="bg-green-100 dark:bg-green-900/40 rounded-lg w-12 h-12 flex items-center justify-center">
              <Award className="h-6 w-6 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Best Score</p>
              <p className="text-3xl font-bold">95%</p>
            </div>
            <div className="bg-purple-100 dark:bg-purple-900/40 rounded-lg w-12 h-12 flex items-center justify-center">
              <Award className="h-6 w-6 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 flex-wrap mb-6">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
              selectedCategory === cat.id
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {cat.label} ({cat.count})
          </button>
        ))}
      </div>

      {/* Quiz List */}
      <div className="space-y-4">
        {filteredQuizzes.map((quiz) => {
          const Icon = quiz.icon;

          return (
            <Card key={quiz.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="bg-secondary rounded-lg w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <Icon className="h-6 w-6 text-muted-foreground" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-lg">{quiz.title}</h3>
                      <Badge variant="outline">{quiz.difficulty}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                      <span>{quiz.questions} questions</span>
                      <span>•</span>
                      <span>{quiz.duration}</span>
                      <span>•</span>
                      <span>{quiz.attempts} attempts</span>
                    </div>
                  </div>

                  <div className="hidden sm:block text-right">
                    <p className="text-sm text-muted-foreground">Last Score</p>
                    <p className={`text-2xl font-bold ${getScoreColor(quiz.lastScore)}`}>
                      {quiz.lastScore}%
                    </p>
                    <p className="text-xs text-muted-foreground">Best: {quiz.bestScore}%</p>
                  </div>

                  <Button className="flex-shrink-0">
                    <Zap className="h-4 w-4 mr-2" />
                    Start
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </main>
  );
};

export default Quiz;
