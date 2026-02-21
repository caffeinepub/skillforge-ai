import { useState } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetSkillById } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Trophy, CheckCircle2, XCircle, ArrowLeft, ArrowRight } from 'lucide-react';

// Mock quiz questions (since backend doesn't have quiz data yet)
const mockQuestions = [
  {
    question: 'What is the primary purpose of this skill?',
    options: [
      'To learn basic concepts',
      'To master advanced techniques',
      'To understand practical applications',
      'All of the above',
    ],
    correctAnswer: 3,
  },
  {
    question: 'Which of the following is a key concept covered in this skill?',
    options: [
      'Fundamental principles',
      'Best practices',
      'Real-world examples',
      'All of the above',
    ],
    correctAnswer: 3,
  },
  {
    question: 'How would you apply this skill in a real project?',
    options: [
      'By following the learned patterns',
      'By adapting to specific requirements',
      'By combining with other skills',
      'All of the above',
    ],
    correctAnswer: 3,
  },
  {
    question: 'What is the most important takeaway from this skill?',
    options: [
      'Theoretical knowledge',
      'Practical implementation',
      'Problem-solving approach',
      'All of the above',
    ],
    correctAnswer: 3,
  },
  {
    question: 'How can you continue improving after completing this skill?',
    options: [
      'Practice regularly',
      'Build projects',
      'Learn related skills',
      'All of the above',
    ],
    correctAnswer: 3,
  },
];

export default function QuizAssessment() {
  const { skillId } = useParams({ from: '/skills/$skillId/quiz' });
  const navigate = useNavigate();
  const { data: skill } = useGetSkillById(Number(skillId));
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(mockQuestions.length).fill(-1));
  const [showResults, setShowResults] = useState(false);

  if (!skill) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading quiz...</p>
      </div>
    );
  }

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < mockQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const calculateScore = () => {
    let correct = 0;
    answers.forEach((answer, index) => {
      if (answer === mockQuestions[index].correctAnswer) {
        correct++;
      }
    });
    return {
      correct,
      total: mockQuestions.length,
      percentage: Math.round((correct / mockQuestions.length) * 100),
    };
  };

  const progress = ((currentQuestion + 1) / mockQuestions.length) * 100;

  if (showResults) {
    const score = calculateScore();
    const passed = score.percentage >= 70;

    return (
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card className="border-2">
            <CardHeader className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                {passed ? (
                  <Trophy className="w-10 h-10 text-primary" />
                ) : (
                  <XCircle className="w-10 h-10 text-destructive" />
                )}
              </div>
              <CardTitle className="text-2xl">
                {passed ? 'Congratulations! 🎉' : 'Keep Learning! 📚'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">{score.percentage}%</div>
                <p className="text-muted-foreground">
                  You got {score.correct} out of {score.total} questions correct
                </p>
              </div>

              {passed && (
                <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                  <p className="text-center font-semibold">
                    🏆 You earned {Number(skill.xpReward)} XP!
                  </p>
                </div>
              )}

              <div className="space-y-3">
                {mockQuestions.map((question, index) => {
                  const isCorrect = answers[index] === question.correctAnswer;
                  return (
                    <div
                      key={index}
                      className={`p-3 rounded-lg border ${
                        isCorrect
                          ? 'bg-green-500/10 border-green-500/20'
                          : 'bg-red-500/10 border-red-500/20'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1">
                          <p className="font-medium mb-1">Question {index + 1}</p>
                          <p className="text-sm text-muted-foreground">{question.question}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => navigate({ to: `/skills/${skillId}/learn` })}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Skill
                </Button>
                {!passed && (
                  <Button
                    className="flex-1"
                    onClick={() => {
                      setShowResults(false);
                      setCurrentQuestion(0);
                      setAnswers(new Array(mockQuestions.length).fill(-1));
                    }}
                  >
                    Retry Quiz
                  </Button>
                )}
                {passed && (
                  <Button className="flex-1" onClick={() => navigate({ to: '/skills' })}>
                    Continue Learning
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const question = mockQuestions[currentQuestion];
  const answeredCount = answers.filter((a) => a !== -1).length;

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <Button
          variant="ghost"
          className="mb-4"
          onClick={() => navigate({ to: `/skills/${skillId}/learn` })}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Skill
        </Button>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between mb-4">
              <CardTitle>{skill.title} - Quiz</CardTitle>
              <span className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {mockQuestions.length}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-4">{question.question}</h3>
              <RadioGroup
                value={answers[currentQuestion]?.toString()}
                onValueChange={(value) => handleAnswerSelect(parseInt(value))}
              >
                <div className="space-y-3">
                  {question.options.map((option, index) => (
                    <div
                      key={index}
                      className={`flex items-center space-x-3 p-4 rounded-lg border transition-colors ${
                        answers[currentQuestion] === index
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                      <Label
                        htmlFor={`option-${index}`}
                        className="flex-1 cursor-pointer font-normal"
                      >
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              <span className="text-sm text-muted-foreground">
                {answeredCount} / {mockQuestions.length} answered
              </span>

              {currentQuestion === mockQuestions.length - 1 ? (
                <Button
                  onClick={handleSubmit}
                  disabled={answeredCount !== mockQuestions.length}
                >
                  Submit Quiz
                  <Trophy className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button onClick={handleNext} disabled={answers[currentQuestion] === -1}>
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
