import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Heart, 
  Search, 
  MoreHorizontal, 
  Eye, 
  Trash2, 
  ShoppingCart,
  ExternalLink,
  Filter,
  Palette
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';

const savedDesigns = [
  {
    id: 1,
    title: "Abstract Gradient Flow",
    image: "https://images.unsplash.com/photo-1753024678878-08d0e424a83b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRlc2lnbiUyMHBhdHRlcm4lMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NTc4Njc5MzZ8MA&ixlib=rb-4.1.0&q=80&w=400",
    category: "Stickers",
    isPopular: true
  },
  {
    id: 2,
    title: "Geometric Modern Pattern",
    image: "https://images.unsplash.com/photo-1714718085992-07ff9ec410eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBwYXR0ZXJucyUyMG1vZGVybiUyMGRlc2lnbnxlbnwxfHx8fDE3NTc4Njc5Mzh8MA&ixlib=rb-4.1.0&q=80&w=400",
    category: "DTF",
    isPopular: false
  },
  {
    id: 3,
    title: "Minimalist Clean Design",
    image: "https://images.unsplash.com/photo-1680782341949-c304e09afc3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZ3JhcGhpYyUyMGRlc2lnbnxlbnwxfHx8fDE3NTc4Njc5NDF8MA&ixlib=rb-4.1.0&q=80&w=400",
    category: "Stickers",
    isPopular: true
  },
  {
    id: 4,
    title: "Trendy Pattern Mix",
    image: "https://images.unsplash.com/photo-1579268351204-346bc5d22f6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVuZHklMjBwYXR0ZXJuJTIwZGVzaWdufGVufDF8fHx8MTc1Nzg2Nzk0NHww&ixlib=rb-4.1.0&q=80&w=400",
    category: "DTF",
    isPopular: false
  },
  {
    id: 5,
    title: "Vibrant Color Burst",
    image: "https://images.unsplash.com/photo-1753024678878-08d0e424a83b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRlc2lnbiUyMHBhdHRlcm4lMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NTc4Njc5MzZ8MA&ixlib=rb-4.1.0&q=80&w=400",
    category: "Stickers",
    isPopular: true
  },
  {
    id: 6,
    title: "Modern Art Fusion",
    image: "https://images.unsplash.com/photo-1714718085992-07ff9ec410eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBwYXR0ZXJucyUyMG1vZGVybiUyMGRlc2lnbnxlbnwxfHx8fDE3NTc4Njc5Mzh8MA&ixlib=rb-4.1.0&q=80&w=400",
    category: "DTF",
    isPopular: false
  },
  {
    id: 7,
    title: "Clean Lines Abstract",
    image: "https://images.unsplash.com/photo-1680782341949-c304e09afc3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZ3JhcGhpYyUyMGRlc2lnbnxlbnwxfHx8fDE3NTc4Njc5NDF8MA&ixlib=rb-4.1.0&q=80&w=400",
    category: "Stickers",
    isPopular: true
  },
  {
    id: 8,
    title: "Bold Pattern Design",
    image: "https://images.unsplash.com/photo-1579268351204-346bc5d22f6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVuZHklMjBwYXR0ZXJuJTIwZGVzaWdufGVufDF8fHx8MTc1Nzg2Nzk0NHww&ixlib=rb-4.1.0&q=80&w=400",
    category: "DTF",
    isPopular: false
  },
  {
    id: 9,
    title: "Gradient Flow Art",
    image: "https://images.unsplash.com/photo-1753024678878-08d0e424a83b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRlc2lnbiUyMHBhdHRlcm4lMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NTc4Njc5MzZ8MA&ixlib=rb-4.1.0&q=80&w=400",
    category: "Stickers",
    isPopular: true
  },
  {
    id: 10,
    title: "Geometric Elegance",
    image: "https://images.unsplash.com/photo-1714718085992-07ff9ec410eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBwYXR0ZXJucyUyMG1vZGVybiUyMGRlc2lnbnxlbnwxfHx8fDE3NTc4Njc5Mzh8MA&ixlib=rb-4.1.0&q=80&w=400",
    category: "DTF",
    isPopular: false
  },
  {
    id: 11,
    title: "Minimal Wonder",
    image: "https://images.unsplash.com/photo-1680782341949-c304e09afc3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZ3JhcGhpYyUyMGRlc2lnbnxlbnwxfHx8fDE3NTc4Njc5NDF8MA&ixlib=rb-4.1.0&q=80&w=400",
    category: "Stickers",
    isPopular: true
  },
  {
    id: 12,
    title: "Dynamic Patterns",
    image: "https://images.unsplash.com/photo-1579268351204-346bc5d22f6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVuZHklMjBwYXR0ZXJuJTIwZGVzaWdufGVufDF8fHx8MTc1Nzg2Nzk0NHww&ixlib=rb-4.1.0&q=80&w=400",
    category: "DTF",
    isPopular: false
  },
  {
    id: 13,
    title: "Creative Expression",
    image: "https://images.unsplash.com/photo-1753024678878-08d0e424a83b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRlc2lnbiUyMHBhdHRlcm4lMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NTc4Njc5MzZ8MA&ixlib=rb-4.1.0&q=80&w=400",
    category: "Stickers",
    isPopular: true
  },
  {
    id: 14,
    title: "Modern Aesthetics",
    image: "https://images.unsplash.com/photo-1714718085992-07ff9ec410eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBwYXR0ZXJucyUyMG1vZGVybiUyMGRlc2lnbnxlbnwxfHx8fDE3NTc4Njc5Mzh8MA&ixlib=rb-4.1.0&q=80&w=400",
    category: "DTF",
    isPopular: false
  },
  {
    id: 15,
    title: "Artistic Vision",
    image: "https://images.unsplash.com/photo-1680782341949-c304e09afc3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZ3JhcGhpYyUyMGRlc2lnbnxlbnwxfHx8fDE3NTc4Njc5NDF8MA&ixlib=rb-4.1.0&q=80&w=400",
    category: "Stickers",
    isPopular: true
  },
  {
    id: 16,
    title: "Design Innovation",
    image: "https://images.unsplash.com/photo-1579268351204-346bc5d22f6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVuZHklMjBwYXR0ZXJuJTIwZGVzaWdufGVufDF8fHx8MTc1Nzg2Nzk0NHww&ixlib=rb-4.1.0&q=80&w=400",
    category: "DTF",
    isPopular: false
  }
];

export function Saved() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [savedItems, setSavedItems] = useState(savedDesigns);

  const filters = ['All', 'Stickers', 'DTF', 'Latest', 'Popular'];

  const filteredDesigns = savedItems.filter(design => {
    const matchesSearch = design.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'All' || 
                         (selectedFilter === 'Popular' && design.isPopular) ||
                         (selectedFilter === 'Latest' && design.id > 12) ||
                         design.category === selectedFilter;
    
    return matchesSearch && matchesFilter;
  });

  const handleUnsave = (designId: number) => {
    setSavedItems(prev => prev.filter(item => item.id !== designId));
  };

  const EmptyState = () => (
    <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
      <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
        <Palette className="w-12 h-12 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-medium mb-2">No saved designs yet</h3>
      <p className="text-muted-foreground mb-6 max-w-md">
        Start exploring our design pack library and save your favorite designs to access them quickly.
      </p>
      <Button>
        <ExternalLink className="w-4 h-4 mr-2" />
        Browse Design Packs
      </Button>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <ExternalLink className="w-4 h-4 mr-2" />
          Go to Design Pack Feed
        </Button>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search saved designs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-full sm:w-80"
            />
          </div>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <Button
            key={filter}
            variant={selectedFilter === filter ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedFilter(filter)}
            className={selectedFilter === filter ? "bg-primary text-primary-foreground" : ""}
          >
            {filter}
          </Button>
        ))}
      </div>

      {/* Designs Grid */}
      {filteredDesigns.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filteredDesigns.map((design) => (
            <Card key={design.id} className="group hover:shadow-lg transition-all duration-200 overflow-hidden">
              <CardContent className="p-0">
                <div className="relative">
                  <ImageWithFallback
                    src={design.image}
                    alt={design.title}
                    className="w-full h-48 object-cover"
                  />
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
                    <Button size="sm" variant="secondary">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="secondary">
                      <ShoppingCart className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Heart Icon */}
                  <Button
                    size="sm"
                    variant="secondary"
                    className="absolute top-2 right-2 w-8 h-8 p-0 bg-white/90 hover:bg-white"
                    onClick={() => handleUnsave(design.id)}
                  >
                    <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                  </Button>

                  {/* Popular Badge */}
                  {design.isPopular && (
                    <Badge className="absolute top-2 left-2 bg-orange-500 text-white border-0">
                      Popular
                    </Badge>
                  )}
                </div>

                <div className="p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate">{design.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{design.category}</p>
                    </div>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleUnsave(design.id)}>
                          <Trash2 className="w-4 h-4 mr-2" />
                          Remove
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          Add to Order
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}