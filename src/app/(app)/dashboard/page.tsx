import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Clock, Lightbulb, Star, Award } from "lucide-react";

const stats = [
  { title: "Time Spent Today", value: "45 Mins", icon: Clock, color: "text-blue-500" },
  { title: "New Words Learned", value: "3", icon: Lightbulb, color: "text-yellow-500" },
  { title: "Stories Created", value: "1", icon: BookOpen, color: "text-green-500" },
  { title: "Stars Earned", value: "5 ⭐", icon: Star, color: "text-accent" },
];

const achievements = [
    { title: "First Story", description: "Wrote your very first AI-powered story!", icon: Award },
    { title: "Curious Explorer", description: "Asked 10 questions to the learning buddy.", icon: Award },
    { title: "Budding Artist", description: "Created your first drawing.", icon: Award },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Your Progress Dashboard</h1>
        <p className="text-muted-foreground">Here's a look at your amazing learning journey!</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-bold font-headline mb-4">Your Achievements</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map((achievement) => (
                <Card key={achievement.title} className="shadow-md hover:shadow-lg transition-shadow flex items-center p-4">
                    <div className="p-3 bg-accent/20 rounded-full mr-4">
                        <achievement.icon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                        <h3 className="font-semibold">{achievement.title}</h3>
                        <p className="text-sm text-muted-foreground">{achievement.description}</p>
                    </div>
                </Card>
            ))}
        </div>
      </div>
    </div>
  );
}
