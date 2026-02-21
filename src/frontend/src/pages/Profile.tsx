import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCertificates } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Trophy, Award, Calendar, Copy, CheckCircle2 } from 'lucide-react';
import { ASSET_PATHS } from '../lib/assetPaths';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';

export default function Profile() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: certificates = [] } = useGetCertificates();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: '/' });
    }
  }, [isAuthenticated, navigate]);

  const principal = identity?.getPrincipal().toString() || '';
  const username = principal.slice(0, 8);

  // Mock completed skills data
  const completedSkills = [
    { name: 'Python Fundamentals', date: '2026-02-15', xp: 100, difficulty: 'Beginner' },
    { name: 'HTML & CSS Fundamentals', date: '2026-02-10', xp: 100, difficulty: 'Beginner' },
    { name: 'Arduino Programming', date: '2026-02-05', xp: 100, difficulty: 'Beginner' },
  ];

  const badges = [
    { name: 'Beginner Master', image: ASSET_PATHS.badges.beginner, description: 'Complete 3 beginner skills' },
    { name: '7-Day Streak', image: ASSET_PATHS.badges.streak, description: 'Maintain a 7-day learning streak' },
  ];

  const portfolioUrl = `${window.location.origin}/portfolio/${username}`;

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <Avatar className="w-24 h-24">
                <AvatarFallback className="text-2xl font-bold bg-primary/10">
                  {username.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">{username}</h1>
                <p className="text-muted-foreground mb-4">Level 3 • 450 XP</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">
                    <Trophy className="w-3 h-3 mr-1" />
                    {completedSkills.length} Skills Completed
                  </Badge>
                  <Badge variant="secondary">
                    <Award className="w-3 h-3 mr-1" />
                    {badges.length} Badges Earned
                  </Badge>
                  <Badge variant="secondary">
                    <Calendar className="w-3 h-3 mr-1" />
                    7 Day Streak
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Completed Skills */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  Completed Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                {completedSkills.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No skills completed yet. Start learning to see your progress here!
                  </p>
                ) : (
                  <div className="space-y-4">
                    {completedSkills.map((skill, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{skill.name}</h4>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <span>📅 {skill.date}</span>
                            <span>🏆 {skill.xp} XP</span>
                            <Badge variant="outline" className="text-xs">
                              {skill.difficulty}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Certificates */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  Certificates
                </CardTitle>
              </CardHeader>
              <CardContent>
                {certificates.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    Complete skills to earn verified certificates!
                  </p>
                ) : (
                  <div className="space-y-4">
                    {certificates.map((cert) => (
                      <div key={Number(cert.id)} className="p-4 border border-border rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{cert.skillName}</h4>
                            <p className="text-sm text-muted-foreground">
                              Issued: {formatDate(cert.issuedAt)}
                            </p>
                          </div>
                          <Trophy className="w-8 h-8 text-primary" />
                        </div>
                        <Separator className="my-3" />
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Verification ID</p>
                            <code className="text-xs bg-muted px-2 py-1 rounded">
                              {cert.id.toString().padStart(8, '0')}
                            </code>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => copyToClipboard(cert.id.toString(), cert.id.toString())}
                          >
                            {copiedId === cert.id.toString() ? (
                              <CheckCircle2 className="w-4 h-4" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Badges */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-primary" />
                  Badges
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {badges.map((badge, index) => (
                    <div key={index} className="text-center">
                      <div className="w-20 h-20 mx-auto mb-2 rounded-full bg-primary/10 flex items-center justify-center p-3">
                        <img src={badge.image} alt={badge.name} className="w-full h-full" />
                      </div>
                      <p className="text-xs font-semibold mb-1">{badge.name}</p>
                      <p className="text-xs text-muted-foreground">{badge.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Portfolio Link */}
            <Card>
              <CardHeader>
                <CardTitle>Portfolio Link</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Share your achievements with others
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={portfolioUrl}
                    readOnly
                    className="flex-1 px-3 py-2 text-sm bg-muted rounded-md"
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => copyToClipboard(portfolioUrl, 'portfolio')}
                  >
                    {copiedId === 'portfolio' ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
