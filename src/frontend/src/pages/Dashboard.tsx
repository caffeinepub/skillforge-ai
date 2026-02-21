import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetAllSkills } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Flame, Trophy, Target, Zap, TrendingUp, BookOpen } from 'lucide-react';
import { getCategoryIcon, getCategoryName } from '../lib/assetPaths';
import { useEffect } from 'react';
import type { SkillCategory } from '../backend';

export default function Dashboard() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: skills = [] } = useGetAllSkills();

  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: '/' });
    }
  }, [isAuthenticated, navigate]);

  // Mock user data (since backend doesn't have getUserProfile yet)
  const mockUserData = {
    xp: 450,
    level: 3,
    nextLevelXp: 600,
    dailyStreak: 7,
    completedSkills: 3,
    totalSkills: skills.length,
    jobReadiness: 35,
  };

  const completionPercentage = mockUserData.totalSkills > 0 
    ? Math.round((mockUserData.completedSkills / mockUserData.totalSkills) * 100)
    : 0;

  const xpProgress = mockUserData.nextLevelXp > 0
    ? (mockUserData.xp / mockUserData.nextLevelXp) * 100
    : 0;

  // Get recommended skills (first 3 beginner skills)
  const recommendedSkills = skills
    .filter((skill) => skill.difficultyLevel === 'beginner')
    .slice(0, 3);

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Welcome back!</h1>
          <p className="text-muted-foreground">Continue your learning journey</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* XP & Level Card */}
          <Card className="border-primary/20 hover:border-primary/40 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Level & XP</CardTitle>
              <Zap className="w-4 h-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-2">Level {mockUserData.level}</div>
              <Progress value={xpProgress} className="h-2 mb-2" />
              <p className="text-xs text-muted-foreground">
                {mockUserData.xp} / {mockUserData.nextLevelXp} XP
              </p>
            </CardContent>
          </Card>

          {/* Daily Streak Card */}
          <Card className="border-chart-1/20 hover:border-chart-1/40 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Daily Streak</CardTitle>
              <Flame className="w-4 h-4 text-chart-1" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-2">{mockUserData.dailyStreak} days</div>
              <p className="text-xs text-muted-foreground">Keep it going! 🔥</p>
            </CardContent>
          </Card>

          {/* Skill Completion Card */}
          <Card className="border-chart-2/20 hover:border-chart-2/40 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Skills Completed</CardTitle>
              <Trophy className="w-4 h-4 text-chart-2" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-2">{completionPercentage}%</div>
              <p className="text-xs text-muted-foreground">
                {mockUserData.completedSkills} of {mockUserData.totalSkills} skills
              </p>
            </CardContent>
          </Card>

          {/* Job Readiness Card */}
          <Card className="border-chart-3/20 hover:border-chart-3/40 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Job Readiness</CardTitle>
              <Target className="w-4 h-4 text-chart-3" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-2">{mockUserData.jobReadiness}%</div>
              <Progress value={mockUserData.jobReadiness} className="h-2 mb-2" />
              <p className="text-xs text-muted-foreground">Keep learning to improve</p>
            </CardContent>
          </Card>
        </div>

        {/* Recommended Skills Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-primary" />
                Recommended for You
              </h2>
              <p className="text-muted-foreground text-sm">Start with these skills to boost your progress</p>
            </div>
            <Button variant="outline" onClick={() => navigate({ to: '/skills' })}>
              View All Skills
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedSkills.map((skill, index) => {
              const categoryIcon = getCategoryIcon(skill.category as SkillCategory);
              const categoryName = getCategoryName(skill.category as SkillCategory);
              
              return (
                <Card key={index} className="hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <img src={categoryIcon} alt={categoryName} className="w-8 h-8" />
                      </div>
                      <span className="px-2 py-1 rounded-full bg-green-500/10 text-green-500 text-xs font-medium">
                        Beginner
                      </span>
                    </div>
                    <CardTitle className="text-lg">{skill.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {skill.description}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                      <span>⏱️ {Number(skill.estimatedDuration)}h</span>
                      <span className="flex items-center gap-1">
                        <Zap className="w-3 h-3 text-primary" />
                        {Number(skill.xpReward)} XP
                      </span>
                    </div>
                    <Button className="w-full" onClick={() => navigate({ to: `/skills/${index}/learn` })}>
                      <BookOpen className="w-4 h-4 mr-2" />
                      Start Learning
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
