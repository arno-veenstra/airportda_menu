'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { MenuItem, UserPreferences, Allergen, Category } from '@/types/menu';
import { menuItems } from '@/data/menuData';
import { ChevronDown, Filter, X } from 'lucide-react';

interface MenuDisplayProps {
  initialPreferences?: UserPreferences;
  onBack: () => void;
}

export default function MenuDisplay({ initialPreferences, onBack }: MenuDisplayProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedAllergens, setSelectedAllergens] = useState<Allergen[]>(
    initialPreferences?.allergens || []
  );
  const [includeAlcohol, setIncludeAlcohol] = useState(
    initialPreferences?.includeAlcohol !== undefined ? initialPreferences.includeAlcohol : true
  );
  const [cabinClass, setCabinClass] = useState<'First Class' | 'Business Class'>(
    initialPreferences?.cabinClass || 'Business Class'
  );

  const allergenOptions: Allergen[] = ['Dairy', 'Gluten', 'Soy', 'Non-vegan'];

  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      // Filter by cabin class
      if (item.availability === 'First Class Only' && cabinClass === 'Business Class') {
        return false;
      }
      if (item.availability === 'Business Class' && cabinClass === 'First Class') {
        return false;
      }

      // Filter by alcohol
      if (!includeAlcohol && item.category === 'Alcohol') {
        return false;
      }

      // Filter by allergens
      if (selectedAllergens.length > 0) {
        const hasAllergen = item.allergens.some(allergen => 
          selectedAllergens.includes(allergen)
        );
        if (hasAllergen) return false;
      }

      return true;
    });
  }, [selectedAllergens, includeAlcohol, cabinClass]);

  const groupedItems = useMemo(() => {
    const groups: Record<Category, MenuItem[]> = {} as Record<Category, MenuItem[]>;
    
    filteredItems.forEach(item => {
      if (!groups[item.category]) {
        groups[item.category] = [];
      }
      groups[item.category].push(item);
    });

    return groups;
  }, [filteredItems]);

  const handleAllergenToggle = (allergen: Allergen) => {
    setSelectedAllergens(prev =>
      prev.includes(allergen)
        ? prev.filter(a => a !== allergen)
        : [...prev, allergen]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur shadow-lg border-b border-slate-200">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className="text-2xl font-light tracking-tight text-slate-900">Menu</h1>
              <p className="text-sm text-slate-600">
                {cabinClass} • {filteredItems.length} items
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="text-slate-600 hover:text-slate-900"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Filter Toggle */}
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="w-full h-11 bg-white border-slate-200 hover:bg-slate-50"
          >
            <Filter className="h-4 w-4 mr-2" />
            {selectedAllergens.length > 0 || !includeAlcohol
              ? `Filters (${selectedAllergens.length + (!includeAlcohol ? 1 : 0)})`
              : 'Filters'}
            <ChevronDown className={`h-4 w-4 ml-auto transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </Button>

          {/* Filter Panel */}
          {showFilters && (
            <Card className="mt-3 border-slate-200 shadow-sm">
              <CardContent className="p-4 space-y-4">
                {/* Cabin Class */}
                <div>
                  <Label className="text-sm font-medium text-slate-700 mb-2 block">
                    Cabin Class
                  </Label>
                  <div className="flex gap-2">
                    <Button
                      variant={cabinClass === 'Business Class' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setCabinClass('Business Class')}
                      className="flex-1"
                    >
                      Business
                    </Button>
                    <Button
                      variant={cabinClass === 'First Class' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setCabinClass('First Class')}
                      className="flex-1"
                    >
                      First Class
                    </Button>
                  </div>
                </div>

                <Separator />

                {/* Beverages */}
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="alcohol-filter"
                    checked={includeAlcohol}
                    onCheckedChange={(checked) => setIncludeAlcohol(checked as boolean)}
                  />
                  <Label htmlFor="alcohol-filter" className="cursor-pointer font-normal">
                    Include alcoholic beverages
                  </Label>
                </div>

                <Separator />

                {/* Allergens */}
                <div>
                  <Label className="text-sm font-medium text-slate-700 mb-2 block">
                    Dietary Restrictions
                  </Label>
                  <div className="space-y-2">
                    {allergenOptions.map((allergen) => (
                      <div key={allergen} className="flex items-center space-x-3">
                        <Checkbox
                          id={`filter-${allergen}`}
                          checked={selectedAllergens.includes(allergen)}
                          onCheckedChange={() => handleAllergenToggle(allergen)}
                        />
                        <Label
                          htmlFor={`filter-${allergen}`}
                          className="cursor-pointer font-normal"
                        >
                          {allergen === 'Non-vegan' ? 'Vegan Only' : `No ${allergen}`}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Menu Items */}
      <ScrollArea className="h-[calc(100vh-160px)]">
        <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
          {Object.keys(groupedItems).length === 0 ? (
            <Card className="bg-white/95 backdrop-blur border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <p className="text-slate-600">
                  No items match your current filters. Try adjusting your preferences.
                </p>
              </CardContent>
            </Card>
          ) : (
            Object.entries(groupedItems).map(([category, items]) => (
              <div key={category} className="space-y-3">
                <h2 className="text-lg font-medium text-white/90 px-2">{category}</h2>
                <div className="space-y-3">
                  {items.map((item) => (
                    <Card
                      key={item.id}
                      className="bg-white/95 backdrop-blur border-0 shadow-lg hover:shadow-xl transition-all"
                    >
                      <CardContent className="p-5">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-lg font-medium text-slate-900 pr-2">
                            {item.item}
                          </h3>
                          {item.availability === 'First Class Only' && (
                            <Badge variant="secondary" className="shrink-0 bg-amber-100 text-amber-900 border-0">
                              First Class
                            </Badge>
                          )}
                          {item.availability === 'Business Class' && (
                            <Badge variant="secondary" className="shrink-0 bg-blue-100 text-blue-900 border-0">
                              Business
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {item.description}
                        </p>
                        {item.allergens.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {item.allergens.map((allergen) => (
                              <Badge
                                key={allergen}
                                variant="outline"
                                className="text-xs font-normal border-slate-300 text-slate-600"
                              >
                                {allergen === 'Non-vegan' ? 'Contains Animal Products' : `Contains ${allergen}`}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
