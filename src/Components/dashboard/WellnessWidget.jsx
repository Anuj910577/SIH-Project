import React, { useState, useEffect } from 'react';
import { Leaf, ChevronRight, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const sampleTips = [
  {
    title: "Morning Warm Water",
    content: "Start your day with warm water infused with ginger and lemon to kindle your digestive fire (Agni) and cleanse your system.",
    category: "diet",
    dosha_focus: "tridoshic",
    image_url: null
  },
  {
    title: "Oil Pulling Ritual",
    content: "Practice oil pulling with sesame or coconut oil for 10-15 minutes each morning to improve oral health and detoxification.",
    category: "lifestyle", 
    dosha_focus: "vata",
    image_url: null
  },
  {
    title: "Abhyanga Self-Massage",
    content: "Perform daily self-massage with warm oil before bathing to nourish your skin, calm your nervous system, and improve circulation.",
    category: "lifestyle",
    dosha_focus: "vata",
    image_url: null
  },
  {
    title: "Mindful Eating",
    content: "Eat your largest meal at midday when your digestive fire is strongest, and avoid eating late in the evening for better digestion.",
    category: "diet",
    dosha_focus: "tridoshic",
    image_url: null
  },
  {
    title: "Evening Wind-Down",
    content: "Create a calming evening routine with gentle yoga, meditation, or reading to prepare your body and mind for restful sleep.",
    category: "lifestyle",
    dosha_focus: "vata",
    image_url: null
  }
];

const categoryColors = {
  diet: 'bg-green-100 text-green-800',
  lifestyle: 'bg-blue-100 text-blue-800', 
  meditation: 'bg-purple-100 text-purple-800',
  yoga: 'bg-orange-100 text-orange-800',
  herbs: 'bg-yellow-100 text-yellow-800',
  seasonal: 'bg-pink-100 text-pink-800',
  general: 'bg-gray-100 text-gray-800'
};

const doshaColors = {
  vata: 'bg-indigo-100 text-indigo-800',
  pitta: 'bg-red-100 text-red-800',
  kapha: 'bg-emerald-100 text-emerald-800',
  tridoshic: 'bg-amber-100 text-amber-800'
};

export default function WellnessWidget({ tips = sampleTips }) {
  const [currentTip, setCurrentTip] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    if (tips && tips.length > 0) {
      setCurrentTip(tips[0]);
    }
  }, [tips]);

  const getNewTip = () => {
    if (!tips || tips.length === 0) return;
    
    setIsRefreshing(true);
    setTimeout(() => {
      const availableTips = tips.filter(tip => tip.id !== currentTip?.id);
      if (availableTips.length > 0) {
        const randomTip = availableTips[Math.floor(Math.random() * availableTips.length)];
        setCurrentTip(randomTip);
      }
      setIsRefreshing(false);
    }, 300);
  };

  if (!currentTip) {
    return (
      <Card className="border-0" style={{backgroundColor: 'var(--background-warm-white)', boxShadow: 'var(--card-shadow)'}}>
        <CardContent className="text-center py-8 space-y-3">
          <Leaf className="w-12 h-12 mx-auto opacity-30" style={{color: 'var(--primary-sage)'}} />
          <p className="text-sm" style={{color: 'var(--text-medium-brown)'}}>
            No wellness tips available at the moment.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl border-0" 
          style={{backgroundColor: 'var(--background-warm-white)', boxShadow: 'var(--card-shadow)'}}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-bold flex items-center gap-2" 
                     style={{color: 'var(--text-rich-brown)'}}>
            <Leaf className="w-5 h-5" style={{color: 'var(--primary-sage)'}} />
            Today's Wellness Tip
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={getNewTip}
            disabled={isRefreshing}
            className="p-2 hover:bg-opacity-50"
            style={{backgroundColor: 'var(--background-cream)'}}
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} 
                       style={{color: 'var(--primary-sage)'}} />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-base leading-tight" 
                style={{color: 'var(--text-rich-brown)'}}>
              {currentTip.title}
            </h3>
            <div className="flex gap-1 flex-shrink-0">
              <Badge className={`text-xs px-2 py-1 ${categoryColors[currentTip.category]}`}>
                {currentTip.category}
              </Badge>
              <Badge className={`text-xs px-2 py-1 ${doshaColors[currentTip.dosha_focus]}`}>
                {currentTip.dosha_focus}
              </Badge>
            </div>
          </div>
          
          <p className="text-sm leading-relaxed" 
             style={{color: 'var(--text-medium-brown)'}}>
            {currentTip.content}
          </p>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-xs" style={{color: 'var(--text-light-brown)'}}>
            Personalized for your wellness journey
          </span>
          
          <Link to={createPageUrl("Wellness")}>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs p-2 hover:bg-opacity-50"
              style={{color: 'var(--primary-sage)'}}
            >
              More Tips
              <ChevronRight className="w-3 h-3 ml-1" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}