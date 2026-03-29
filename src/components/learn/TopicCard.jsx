"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CircleCheck as CheckCircle2, Circle } from 'lucide-react';
import * as Icons from 'lucide-react';
import { useRouter } from 'next/navigation';

const TopicCard = ({ topic, isCompleted, progress }) => {
  const IconComponent = Icons[topic.icon] || Icons.Code; // Default to Code icon if not found
  const router = useRouter();

  const onClick = () => {
    router.push(`/learn/${topic.id}`);
  };

  return (
    <Card
      className="cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1"
      onClick={onClick}
    >
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <IconComponent className="h-6 w-6 text-primary" />
          </div>
          {isCompleted ? (
            <Badge variant="default" className="bg-green-600">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              Completed
            </Badge>
          ) : progress > 0 ? (
            <Badge variant="secondary">
              <Circle className="h-3 w-3 mr-1" />
              {progress}% Done
            </Badge>
          ) : (
            <Badge variant="outline">Start</Badge>
          )}
        </div>
        <CardTitle>{topic.title}</CardTitle>
        <CardDescription>{topic.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="w-full bg-secondary rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </CardContent>
    </Card>
  );
}

export default TopicCard