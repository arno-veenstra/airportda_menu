'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { UserPreferences, Allergen } from '@/types/menu';

interface QuestionnaireProps {
  onComplete: (preferences: UserPreferences) => void;
  onSkip: () => void;
}

export default function Questionnaire({ onComplete, onSkip }: QuestionnaireProps) {
  const [cabinClass, setCabinClass] = useState<'First Class' | 'Business Class'>('Business Class');
  const [selectedAllergens, setSelectedAllergens] = useState<Allergen[]>([]);
  const [includeAlcohol, setIncludeAlcohol] = useState(true);

  const allergenOptions: Allergen[] = ['Dairy', 'Gluten', 'Soy', 'Non-vegan'];

  const handleAllergenToggle = (allergen: Allergen) => {
    setSelectedAllergens(prev =>
      prev.includes(allergen)
        ? prev.filter(a => a !== allergen)
        : [...prev, allergen]
    );
  };

  const handleSubmit = () => {
    onComplete({
      cabinClass,
      allergens: selectedAllergens,
      includeAlcohol
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white/95 backdrop-blur shadow-2xl border-0">
        <CardHeader className="space-y-2 text-center pb-6">
          <CardTitle className="text-3xl font-light tracking-tight">Welcome</CardTitle>
          <CardDescription className="text-base text-slate-600">
            Let us personalize your menu experience
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-8">
          {/* Cabin Class Selection */}
          <div className="space-y-4">
            <Label className="text-sm font-medium text-slate-700">Your Cabin Class</Label>
            <RadioGroup value={cabinClass} onValueChange={(value) => setCabinClass(value as any)}>
              <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                <RadioGroupItem value="First Class" id="first" className="border-slate-300" />
                <Label htmlFor="first" className="flex-1 cursor-pointer font-normal">
                  First Class
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                <RadioGroupItem value="Business Class" id="business" className="border-slate-300" />
                <Label htmlFor="business" className="flex-1 cursor-pointer font-normal">
                  Business Class
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Beverage Preference */}
          <div className="space-y-4">
            <Label className="text-sm font-medium text-slate-700">Beverage Preferences</Label>
            <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
              <Checkbox
                id="alcohol"
                checked={includeAlcohol}
                onCheckedChange={(checked) => setIncludeAlcohol(checked as boolean)}
                className="border-slate-300"
              />
              <Label htmlFor="alcohol" className="flex-1 cursor-pointer font-normal">
                Include alcoholic beverages
              </Label>
            </div>
          </div>

          {/* Allergen Selection */}
          <div className="space-y-4">
            <Label className="text-sm font-medium text-slate-700">
              Dietary Restrictions
              <span className="text-xs font-normal text-slate-500 ml-2">(Optional)</span>
            </Label>
            <div className="space-y-2">
              {allergenOptions.map((allergen) => (
                <div
                  key={allergen}
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <Checkbox
                    id={allergen}
                    checked={selectedAllergens.includes(allergen)}
                    onCheckedChange={() => handleAllergenToggle(allergen)}
                    className="border-slate-300"
                  />
                  <Label htmlFor={allergen} className="flex-1 cursor-pointer font-normal">
                    {allergen === 'Non-vegan' ? 'Vegan Only' : `No ${allergen}`}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-4">
            <Button
              onClick={handleSubmit}
              className="w-full h-12 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-lg shadow-lg transition-all"
            >
              View Personalized Menu
            </Button>
            <Button
              onClick={onSkip}
              variant="ghost"
              className="w-full h-12 text-slate-600 hover:text-slate-900 hover:bg-slate-100 font-normal"
            >
              Skip to Full Menu
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
