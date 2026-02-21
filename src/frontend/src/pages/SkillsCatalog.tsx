import { useState, useMemo } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useGetAllSkills } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BookOpen, Zap, Filter } from 'lucide-react';
import { getCategoryIcon, getCategoryName } from '../lib/assetPaths';
import type { Skill, SkillCategory, Variant_intermediate_beginner_advanced } from '../backend';

export default function SkillsCatalog() {
  const navigate = useNavigate();
  const { data: skills = [], isLoading } = useGetAllSkills();
  
  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<string>('recommended');

  const difficulties = ['beginner', 'intermediate', 'advanced'];
  const categories = [
    { key: 'aiDataScience', label: 'AI & Data Science' },
    { key: 'softwareDevelopment', label: 'Software Development' },
    { key: 'gameDevelopment', label: 'Game Development' },
    { key: 'cybersecurity', label: 'Cybersecurity' },
    { key: 'robotics', label: 'Robotics & IoT' },
  ];

  const toggleDifficulty = (difficulty: string) => {
    setSelectedDifficulties((prev) =>
      prev.includes(difficulty) ? prev.filter((d) => d !== difficulty) : [...prev, difficulty]
    );
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const getDifficultyLevel = (skill: Skill): string => {
    return skill.difficultyLevel as string;
  };

  const filteredAndSortedSkills = useMemo(() => {
    let filtered = skills;

    // Filter by difficulty
    if (selectedDifficulties.length > 0) {
      filtered = filtered.filter((skill) => {
        const level = getDifficultyLevel(skill);
        return selectedDifficulties.includes(level);
      });
    }

    // Filter by category
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((skill) => {
        return selectedCategories.includes(skill.category as string);
      });
    }

    // Sort
    const sorted = [...filtered];
    if (sortBy === 'xp-high') {
      sorted.sort((a, b) => Number(b.xpReward) - Number(a.xpReward));
    } else if (sortBy === 'xp-low') {
      sorted.sort((a, b) => Number(a.xpReward) - Number(b.xpReward));
    } else if (sortBy === 'duration') {
      sorted.sort((a, b) => Number(a.estimatedDuration) - Number(b.estimatedDuration));
    }

    return sorted;
  }, [skills, selectedDifficulties, selectedCategories, sortBy]);

  const getDifficultyColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-green-500/10 text-green-500';
      case 'intermediate':
        return 'bg-yellow-500/10 text-yellow-500';
      case 'advanced':
        return 'bg-red-500/10 text-red-500';
      default:
        return 'bg-gray-500/10 text-gray-500';
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Skills Catalog</h1>
          <p className="text-muted-foreground">
            Explore {skills.length}+ skills across 5 career domains
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-64 shrink-0">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Difficulty Filter */}
                <div>
                  <h3 className="font-semibold mb-3">Difficulty Level</h3>
                  <div className="space-y-2">
                    {difficulties.map((difficulty) => (
                      <div key={difficulty} className="flex items-center space-x-2">
                        <Checkbox
                          id={difficulty}
                          checked={selectedDifficulties.includes(difficulty)}
                          onCheckedChange={() => toggleDifficulty(difficulty)}
                        />
                        <Label
                          htmlFor={difficulty}
                          className="text-sm font-normal cursor-pointer capitalize"
                        >
                          {difficulty}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Category Filter */}
                <div>
                  <h3 className="font-semibold mb-3">Career Domain</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <div key={category.key} className="flex items-center space-x-2">
                        <Checkbox
                          id={category.key}
                          checked={selectedCategories.includes(category.key)}
                          onCheckedChange={() => toggleCategory(category.key)}
                        />
                        <Label
                          htmlFor={category.key}
                          className="text-sm font-normal cursor-pointer"
                        >
                          {category.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                {(selectedDifficulties.length > 0 || selectedCategories.length > 0) && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      setSelectedDifficulties([]);
                      setSelectedCategories([]);
                    }}
                  >
                    Clear All Filters
                  </Button>
                )}
              </CardContent>
            </Card>
          </aside>

          {/* Skills Grid */}
          <div className="flex-1">
            {/* Sort Controls */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">
                Showing {filteredAndSortedSkills.length} skill{filteredAndSortedSkills.length !== 1 ? 's' : ''}
              </p>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recommended">Recommended</SelectItem>
                  <SelectItem value="xp-high">Highest XP</SelectItem>
                  <SelectItem value="xp-low">Lowest XP</SelectItem>
                  <SelectItem value="duration">Shortest Duration</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Skills Grid */}
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading skills...</p>
              </div>
            ) : filteredAndSortedSkills.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No skills found matching your filters.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredAndSortedSkills.map((skill, index) => {
                  const categoryIcon = getCategoryIcon(skill.category as SkillCategory);
                  const categoryName = getCategoryName(skill.category as SkillCategory);
                  const difficultyLevel = getDifficultyLevel(skill);

                  return (
                    <Card
                      key={index}
                      className="hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between mb-2">
                          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                            <img src={categoryIcon} alt={categoryName} className="w-8 h-8" />
                          </div>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getDifficultyColor(
                              difficultyLevel
                            )}`}
                          >
                            {difficultyLevel}
                          </span>
                        </div>
                        <CardTitle className="text-lg">{skill.title}</CardTitle>
                        <p className="text-xs text-muted-foreground">{categoryName}</p>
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
                        <Button
                          className="w-full"
                          onClick={() => navigate({ to: `/skills/${index}/learn` })}
                        >
                          <BookOpen className="w-4 h-4 mr-2" />
                          Start Skill
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
