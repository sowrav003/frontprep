import TopicCard from "@/components/learn/TopicCard";
import { learningData } from "@/lib/learningData";
import { Lightbulb } from "lucide-react";

const Learn = () => {
  return (
    <main className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Learning Modules</h1>
        <p className="text-muted-foreground">
          Explore our comprehensive learning resources to boost your coding skills and ace your interviews!
        </p>
      </div>

      {/* Info Banner */}
      <div className="rounded-lg border bg-muted/50 p-4 mb-6 flex items-start gap-3">
        <Lightbulb className="h-5 w-5 flex-shrink-0 mt-0.5" />
        <p className="text-sm">
          Complete each topic to build a strong foundation. Topics include code examples, best practices, and common mistakes to avoid.
        </p>
      </div>

      {/* Topic Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {learningData.map((topic, index) => (
          <TopicCard
            key={topic.id}
            topic={topic}
            isCompleted={false}
            progress={0}
          />
        ))}
      </div>
    </main>
  );
};

export default Learn;
