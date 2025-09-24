import React from 'react';
import { Calendar, MessageSquare, Phone, FileText, Settings, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const quickActions = [
  { 
    icon: Calendar, 
    label: 'Reschedule', 
    description: 'Modify session',
    color: 'var(--primary-sage)',
    bgColor: 'var(--primary-sage-light)'
  },
  { 
    icon: MessageSquare, 
    label: 'Chat', 
    description: 'Talk to therapist',
    color: 'var(--secondary-amber)',
    bgColor: 'var(--secondary-amber-light)'
  },
  { 
    icon: FileText, 
    label: 'Log Health', 
    description: 'Daily feedback',
    color: 'var(--accent-forest)',
    bgColor: 'var(--primary-sage-light)'
  },
  { 
    icon: Heart, 
    label: 'Wellness', 
    description: 'Tips & guidance',
    color: 'var(--secondary-amber-dark)',
    bgColor: 'var(--secondary-amber-light)'
  },
];

export default function QuickActions({ onActionClick }) {
  return (
    <Card className="border-0" style={{backgroundColor: 'var(--background-warm-white)', boxShadow: 'var(--card-shadow)'}}>
      <CardContent className="p-6">
        <h3 className="font-bold text-lg mb-4" style={{color: 'var(--text-rich-brown)'}}>
          Quick Actions
        </h3>
        
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action, index) => {
            const IconComponent = action.icon;
            return (
              <Button
                key={index}
                variant="ghost"
                className="h-auto p-4 flex flex-col items-center gap-2 hover:shadow-md transition-all duration-300 border border-opacity-20 hover:border-opacity-40"
                style={{
                  backgroundColor: 'var(--background-cream)',
                  borderColor: action.color,
                }}
                onClick={() => onActionClick(action.label.toLowerCase())}
              >
                <div 
                  className="p-3 rounded-xl" 
                  style={{backgroundColor: action.bgColor, opacity: 0.9}}
                >
                  <IconComponent className="w-5 h-5" style={{color: action.color}} />
                </div>
                <div className="text-center">
                  <div className="font-semibold text-sm" style={{color: 'var(--text-rich-brown)'}}>
                    {action.label}
                  </div>
                  <div className="text-xs" style={{color: 'var(--text-medium-brown)'}}>
                    {action.description}
                  </div>
                </div>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}