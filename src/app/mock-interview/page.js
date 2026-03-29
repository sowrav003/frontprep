"use client";

import { useState } from "react";
import { Calendar, Clock, Users, Video, Zap, CheckCircle, Trophy, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const MockInterview = () => {
  const [activeTab, setActiveTab] = useState("upcoming");

  const upcomingSessions = [
    {
      id: 1,
      title: "Behavioral Round - FAANG Prep",
      type: "Behavioral",
      date: "Mar 25, 2024",
      time: "2:00 PM",
      duration: "45 min",
      interviewer: "Alex Johnson",
      level: "Intermediate",
      status: "confirmed"
    },
    {
      id: 2,
      title: "Technical Interview - System Design",
      type: "Technical",
      date: "Mar 27, 2024",
      time: "3:30 PM",
      duration: "60 min",
      interviewer: "Sarah Lee",
      level: "Advanced",
      status: "scheduled"
    }
  ];

  const pastSessions = [
    {
      id: 1,
      title: "JavaScript Basics Review",
      type: "Technical",
      date: "Mar 20, 2024",
      score: 82,
      duration: "30 min",
      feedback: "Good fundamentals, improve on edge cases"
    },
    {
      id: 2,
      title: "Behavioral Patterns",
      type: "Behavioral",
      date: "Mar 18, 2024",
      score: 88,
      duration: "45 min",
      feedback: "Excellent communication, clear examples"
    },
    {
      id: 3,
      title: "Coding Challenge Round 1",
      type: "Technical",
      date: "Mar 15, 2024",
      score: 75,
      duration: "60 min",
      feedback: "Logic solid, optimize time complexity"
    }
  ];

  const getTypeColor = (type) => {
    return type === "Behavioral"
      ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300"
      : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
  };

  const getLevelColor = (level) => {
    switch (level) {
      case "Beginner": return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300";
      case "Intermediate": return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300";
      case "Advanced": return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getScoreColor = (score) => {
    if (score >= 85) return "text-green-600 dark:text-green-400";
    if (score >= 75) return "text-blue-600 dark:text-blue-400";
    return "text-orange-600 dark:text-orange-400";
  };

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Mock Interviews</h1>
        <p className="text-muted-foreground">
          Practice with real interviewers, get expert feedback, and land your dream job.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Interviews Completed</p>
              <p className="text-3xl font-bold">12</p>
            </div>
            <div className="bg-blue-100 dark:bg-blue-900/40 rounded-lg w-12 h-12 flex items-center justify-center">
              <Video className="h-6 w-6 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Average Score</p>
              <p className="text-3xl font-bold">82%</p>
            </div>
            <div className="bg-green-100 dark:bg-green-900/40 rounded-lg w-12 h-12 flex items-center justify-center">
              <Trophy className="h-6 w-6 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Upcoming Sessions</p>
              <p className="text-3xl font-bold">2</p>
            </div>
            <div className="bg-purple-100 dark:bg-purple-900/40 rounded-lg w-12 h-12 flex items-center justify-center">
              <Flame className="h-6 w-6 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-secondary p-1 rounded-lg mb-6 w-fit">
        <button
          onClick={() => setActiveTab("upcoming")}
          className={`px-4 py-2 font-medium text-sm rounded-md transition-colors ${
            activeTab === "upcoming"
              ? "bg-background shadow"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Upcoming Sessions
        </button>
        <button
          onClick={() => setActiveTab("past")}
          className={`px-4 py-2 font-medium text-sm rounded-md transition-colors ${
            activeTab === "past"
              ? "bg-background shadow"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Past Sessions
        </button>
      </div>

      {/* Content */}
      {activeTab === "upcoming" && (
        <div className="space-y-4">
          {upcomingSessions.map((session) => (
            <Card key={session.id}>
              <CardContent className="p-4">
                <div className="flex flex-col gap-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-100 dark:bg-blue-900/40 rounded-lg w-10 h-10 flex items-center justify-center flex-shrink-0">
                      <Video className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">{session.title}</h3>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <Badge className={getTypeColor(session.type)}>{session.type}</Badge>
                        <Badge className={getLevelColor(session.level)}>{session.level}</Badge>
                        <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300">
                          {session.status}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" /> {session.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" /> {session.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" /> {session.interviewer}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Reschedule</Button>
                    <Button size="sm">
                      <Zap className="h-4 w-4 mr-2" />
                      Join Now
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === "past" && (
        <div className="space-y-4">
          {pastSessions.map((session) => (
            <Card key={session.id}>
              <CardContent className="p-4">
                <div className="flex flex-col gap-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-green-100 dark:bg-green-900/40 rounded-lg w-10 h-10 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">{session.title}</h3>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <Badge className={getTypeColor(session.type)}>{session.type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground italic mb-2">&ldquo;{session.feedback}&rdquo;</p>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span>{session.date}</span>
                        <span>•</span>
                        <span>{session.duration}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground mb-1">Final Score</p>
                      <p className={`text-4xl font-bold ${getScoreColor(session.score)}`}>
                        {session.score}%
                      </p>
                    </div>
                    <Button variant="outline">View Details</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </main>
  );
};

export default MockInterview;
