import { useState } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetSkillById } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { BookOpen, Code, FileText, Trophy, CheckCircle2, Circle, ArrowLeft } from 'lucide-react';
import { getCategoryIcon, getCategoryName } from '../lib/assetPaths';
import type { SkillCategory } from '../backend';

export default function SkillLearning() {
  const { skillId } = useParams({ from: '/skills/$skillId/learn' });
  const navigate = useNavigate();
  const { data: skill, isLoading } = useGetSkillById(Number(skillId));
  
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);
  const [notes, setNotes] = useState('');
  const [activeTab, setActiveTab] = useState('lessons');

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading skill...</p>
      </div>
    );
  }

  if (!skill) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Skill not found</p>
          <Button onClick={() => navigate({ to: '/skills' })}>Back to Skills</Button>
        </div>
      </div>
    );
  }

  const categoryIcon = getCategoryIcon(skill.category as SkillCategory);
  const categoryName = getCategoryName(skill.category as SkillCategory);
  
  const totalLessons = skill.contentStructure.microLessons.length;
  const progress = totalLessons > 0 ? (completedLessons.length / totalLessons) * 100 : 0;

  const toggleLessonComplete = (index: number) => {
    setCompletedLessons((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <Button
          variant="ghost"
          className="mb-4"
          onClick={() => navigate({ to: '/skills' })}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Skills
        </Button>

        <div className="flex items-start gap-6 mb-8">
          <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <img src={categoryIcon} alt={categoryName} className="w-10 h-10" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-muted-foreground mb-1">{categoryName}</p>
            <h1 className="text-3xl font-bold mb-2">{skill.title}</h1>
            <p className="text-muted-foreground mb-4">{skill.description}</p>
            <div className="flex items-center gap-4 text-sm">
              <span>⏱️ {Number(skill.estimatedDuration)} hours</span>
              <span>🏆 {Number(skill.xpReward)} XP</span>
              <span>{totalLessons} lessons</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Overall Progress</span>
              <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </CardContent>
        </Card>

        {/* Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="lessons">
              <BookOpen className="w-4 h-4 mr-2" />
              Lessons
            </TabsTrigger>
            <TabsTrigger value="exercises">
              <Code className="w-4 h-4 mr-2" />
              Exercises
            </TabsTrigger>
            <TabsTrigger value="project">
              <FileText className="w-4 h-4 mr-2" />
              Project
            </TabsTrigger>
            <TabsTrigger value="quiz">
              <Trophy className="w-4 h-4 mr-2" />
              Quiz
            </TabsTrigger>
          </TabsList>

          {/* Lessons Tab */}
          <TabsContent value="lessons" className="space-y-4">
            {skill.contentStructure.microLessons.map((lesson, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg flex items-center gap-2">
                        {completedLessons.includes(index) ? (
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                        ) : (
                          <Circle className="w-5 h-5 text-muted-foreground" />
                        )}
                        Lesson {index + 1}: {lesson.moduleTitle}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        ⏱️ {Number(lesson.estimatedDuration)} minutes
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant={completedLessons.includes(index) ? 'outline' : 'default'}
                      onClick={() => toggleLessonComplete(index)}
                    >
                      {completedLessons.includes(index) ? 'Completed' : 'Mark Complete'}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{lesson.moduleDescription}</p>
                  {lesson.exercises.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-2">Exercises:</h4>
                      <ul className="list-disc list-inside space-y-1">
                        {lesson.exercises.map((exercise, exIndex) => (
                          <li key={exIndex} className="text-sm text-muted-foreground">
                            {exercise}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Exercises Tab */}
          <TabsContent value="exercises" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Practice Exercises</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {skill.contentStructure.practiceExercises.map((exercise, index) => (
                  <div key={index} className="p-4 border border-border rounded-lg">
                    <h4 className="font-semibold mb-2">Exercise {index + 1}</h4>
                    <p className="text-muted-foreground mb-3">{exercise}</p>
                    <Textarea
                      placeholder="Write your solution here..."
                      className="min-h-[120px] font-mono text-sm"
                    />
                    <Button className="mt-3" size="sm">
                      Submit Solution
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Project Tab */}
          <TabsContent value="project">
            <Card>
              <CardHeader>
                <CardTitle>Mini Project</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6">{skill.contentStructure.miniProject}</p>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Project Notes</h4>
                    <Textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Document your project progress, challenges, and solutions..."
                      className="min-h-[200px]"
                    />
                  </div>
                  <Button>Submit Project</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Quiz Tab */}
          <TabsContent value="quiz">
            <Card>
              <CardHeader>
                <CardTitle>Skill Assessment Quiz</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6">
                  Test your knowledge and earn XP by completing the skill quiz. You need to score at least 70% to pass.
                </p>
                <div className="flex items-center gap-4">
                  <Button
                    size="lg"
                    onClick={() => navigate({ to: `/skills/${skillId}/quiz` })}
                  >
                    <Trophy className="w-5 h-5 mr-2" />
                    Start Quiz
                  </Button>
                  <div className="text-sm text-muted-foreground">
                    <p>🏆 Earn {Number(skill.xpReward)} XP</p>
                    <p>⏱️ Estimated time: 15 minutes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
