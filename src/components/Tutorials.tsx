import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Play, 
  Clock, 
  Users, 
  Star, 
  BookOpen, 
  Video, 
  FileImage, 
  CheckCircle, 
  Download,
  ExternalLink,
  Eye,
  Heart,
  Share2,
  GraduationCap
} from 'lucide-react';

interface Tutorial {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'infographic';
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  views: number;
  rating: number;
  thumbnail: string;
  completed: boolean;
  category: string;
}

const tutorialsData: Tutorial[] = [
  {
    id: '1',
    title: 'DTF Printing Basics: Getting Started',
    description: 'Learn the fundamentals of Direct-to-Film printing, from understanding the process to setting up your first order.',
    type: 'video',
    duration: '12 min',
    difficulty: 'Beginner',
    views: 15420,
    rating: 4.8,
    thumbnail: 'https://images.unsplash.com/photo-1694878982098-1cec80d96eca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHR1dG9yaWFsJTIwbGVhcm5pbmclMjBvbmxpbmV8ZW58MXx8fHwxNzU3ODY4NjYzfDA&ixlib=rb-4.1.0&q=80&w=400',
    completed: true,
    category: 'Getting Started'
  },
  {
    id: '2',
    title: 'Design Requirements & File Preparation',
    description: 'Step-by-step guide on preparing your design files for DTF printing, including resolution, color modes, and format requirements.',
    type: 'infographic',
    duration: '5 min read',
    difficulty: 'Beginner',
    views: 8930,
    rating: 4.9,
    thumbnail: 'https://images.unsplash.com/photo-1636247498840-693054bb4bcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhpbmZvZ3JhcGhpYyUyMGRlc2lnbiUyMHR1dG9yaWFsfGVufDF8fHx8MTc1Nzg2ODY2NXww&ixlib=rb-4.1.0&q=80&w=400',
    completed: true,
    category: 'Design Prep'
  },
  {
    id: '3',
    title: 'Complete DTF Order Walkthrough',
    description: 'Watch a complete walkthrough of placing a DTF order from design upload to checkout and delivery tracking.',
    type: 'video',
    duration: '18 min',
    difficulty: 'Beginner',
    views: 12450,
    rating: 4.7,
    thumbnail: 'https://images.unsplash.com/photo-1730818876613-f05d86886e93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwdHV0b3JpYWwlMjBndWlkZXxlbnwxfHx8fDE3NTc4Njg2Njh8MA&ixlib=rb-4.1.0&q=80&w=400',
    completed: false,
    category: 'Ordering Process'
  },
  {
    id: '4',
    title: 'DTF Material & Size Selection Guide',
    description: 'Comprehensive infographic showing different DTF materials, their applications, and how to choose the right size for your project.',
    type: 'infographic',
    duration: '8 min read',
    difficulty: 'Intermediate',
    views: 6720,
    rating: 4.6,
    thumbnail: 'https://images.unsplash.com/photo-1636247498840-693054bb4bcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhpbmZvZ3JhcGhpYyUyMGRlc2lnbiUyMHR1dG9yaWFsfGVufDF8fHx8MTc1Nzg2ODY2NXww&ixlib=rb-4.1.0&q=80&w=400',
    completed: false,
    category: 'Materials'
  },
  {
    id: '5',
    title: 'Advanced Color Management for DTF',
    description: 'Learn about color profiles, RGB vs CMYK, and how to ensure your prints match your design expectations.',
    type: 'video',
    duration: '25 min',
    difficulty: 'Advanced',
    views: 4320,
    rating: 4.9,
    thumbnail: 'https://images.unsplash.com/photo-1694878982098-1cec80d96eca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHR1dG9yaWFsJTIwbGVhcm5pbmclMjBvbmxpbmV8ZW58MXx8fHwxNzU3ODY4NjYzfDA&ixlib=rb-4.1.0&q=80&w=400',
    completed: false,
    category: 'Advanced Techniques'
  },
  {
    id: '6',
    title: 'Troubleshooting Common DTF Issues',
    description: 'Visual guide to identifying and solving common DTF printing problems like adhesion issues, color bleeding, and texture problems.',
    type: 'infographic',
    duration: '10 min read',
    difficulty: 'Intermediate',
    views: 7890,
    rating: 4.5,
    thumbnail: 'https://images.unsplash.com/photo-1730818876613-f05d86886e93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwdHV0b3JpYWwlMjBndWlkZXxlbnwxfHx8fDE3NTc4Njg2Njh8MA&ixlib=rb-4.1.0&q=80&w=400',
    completed: false,
    category: 'Troubleshooting'
  }
];

const categories = ['All', 'Getting Started', 'Design Prep', 'Ordering Process', 'Materials', 'Advanced Techniques', 'Troubleshooting'];

export function Tutorials() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeTab, setActiveTab] = useState('all');

  const filteredTutorials = tutorialsData.filter(tutorial => {
    const matchesCategory = selectedCategory === 'All' || tutorial.category === selectedCategory;
    const matchesTab = activeTab === 'all' || tutorial.type === activeTab;
    return matchesCategory && matchesTab;
  });

  const completedCount = tutorialsData.filter(t => t.completed).length;
  const progressPercentage = (completedCount / tutorialsData.length) * 100;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Intermediate':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Advanced':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) 
            ? 'text-yellow-400 fill-yellow-400' 
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="space-y-6">
      {/* Progress Overview */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-blue-200 dark:border-blue-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-900 dark:text-blue-100">
            <GraduationCap className="h-6 w-6" />
            Learning Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Completed Tutorials</span>
              <span className="text-sm text-muted-foreground">{completedCount} of {tutorialsData.length}</span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
            <p className="text-sm text-muted-foreground">
              {progressPercentage.toFixed(0)}% complete • Keep learning to become a DTF expert!
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all" className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            All Content
          </TabsTrigger>
          <TabsTrigger value="video" className="flex items-center gap-2">
            <Video className="h-4 w-4" />
            Videos
          </TabsTrigger>
          <TabsTrigger value="infographic" className="flex items-center gap-2">
            <FileImage className="h-4 w-4" />
            Infographics
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTutorials.map((tutorial) => (
              <Card key={tutorial.id} className="group hover:shadow-lg transition-all duration-200 overflow-hidden">
                <div className="relative">
                  <ImageWithFallback
                    src={tutorial.thumbnail}
                    alt={tutorial.title}
                    className="w-full h-48 object-cover"
                  />
                  
                  {/* Content Type Indicator */}
                  <div className="absolute top-3 left-3">
                    <Badge variant="secondary" className="bg-black/80 text-white border-0">
                      {tutorial.type === 'video' ? (
                        <><Video className="w-3 h-3 mr-1" /> Video</>
                      ) : (
                        <><FileImage className="w-3 h-3 mr-1" /> Guide</>
                      )}
                    </Badge>
                  </div>

                  {/* Completion Status */}
                  {tutorial.completed && (
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-green-600 text-white border-0">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Completed
                      </Badge>
                    </div>
                  )}

                  {/* Play Button for Videos */}
                  {tutorial.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                      <Button size="lg" className="rounded-full w-16 h-16 bg-white/90 text-black hover:bg-white">
                        <Play className="w-6 h-6 ml-1" />
                      </Button>
                    </div>
                  )}
                </div>

                <CardContent className="p-4">
                  <div className="space-y-3">
                    {/* Title and Description */}
                    <div>
                      <h3 className="font-semibold text-lg leading-tight mb-2">{tutorial.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{tutorial.description}</p>
                    </div>

                    {/* Meta Information */}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {tutorial.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {tutorial.views.toLocaleString()}
                      </div>
                    </div>

                    {/* Rating and Difficulty */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        {renderStars(tutorial.rating)}
                        <span className="text-sm font-medium ml-1">{tutorial.rating}</span>
                      </div>
                      <Badge variant="outline" className={getDifficultyColor(tutorial.difficulty)}>
                        {tutorial.difficulty}
                      </Badge>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 pt-2">
                      <Button className="flex-1" size="sm">
                        {tutorial.type === 'video' ? (
                          <>
                            <Play className="w-4 h-4 mr-2" />
                            Watch Now
                          </>
                        ) : (
                          <>
                            <Eye className="w-4 h-4 mr-2" />
                            View Guide
                          </>
                        )}
                      </Button>
                      
                      <Button variant="outline" size="sm">
                        <Heart className="w-4 h-4" />
                      </Button>
                      
                      <Button variant="outline" size="sm">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Empty State */}
          {filteredTutorials.length === 0 && (
            <div className="text-center py-16">
              <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No tutorials found</h3>
              <p className="text-muted-foreground">
                Try adjusting your filters to find the content you're looking for.
              </p>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Quick Help Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ExternalLink className="h-5 w-5" />
            Additional Resources
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-2">
              <div className="flex items-center gap-2 w-full">
                <Download className="h-5 w-5" />
                <span className="font-medium">Download Design Templates</span>
              </div>
              <span className="text-sm text-muted-foreground text-left">
                Get pre-made templates to speed up your design process
              </span>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-2">
              <div className="flex items-center gap-2 w-full">
                <BookOpen className="h-5 w-5" />
                <span className="font-medium">DTF Printing Guidelines</span>
              </div>
              <span className="text-sm text-muted-foreground text-left">
                Complete documentation on DTF printing specifications
              </span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}