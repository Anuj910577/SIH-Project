
import React from 'react';
import { Activity, Target, Calendar, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const phaseColors = {
  purvakarma: { 
    bg: 'bg-yellow-100', 
    text: 'text-yellow-800', 
    border: 'border-yellow-200',
    gradient: 'from-yellow-400 to-amber-500',
    name: 'Purvakarma (Preparation)'
  },
  pradhanakarma: { 
    bg: 'bg-green-100', 
    text: 'text-green-800', 
    border: 'border-green-200',
    gradient: 'from-green-400 to-emerald-500',
    name: 'Pradhanakarma (Main Treatment)'
  },
  paschatkarma: { 
    bg: 'bg-blue-100', 
    text: 'text-blue-800', 
    border: 'border-blue-200',
    gradient: 'from-blue-400 to-indigo-500',
    name: 'Paschatkarma (Recovery)'
  }
};

export default function TherapyTracker({ progress, onViewProgress }) {
  if (!progress) {
    return (
      <Link to={createPageUrl("Progress")}>
        <Card className="overflow-hidden border-0 h-full" 
              style={{backgroundColor: 'var(--background-warm-white)', boxShadow: 'var(--card-shadow)'}}>
          <CardContent className="text-center py-12 space-y-3">
            <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center" 
                style={{backgroundColor: 'var(--primary-sage-light)', opacity: 0.3}}>
              <Activity className="w-8 h-8" style={{color: 'var(--primary-sage)'}} />
            </div>
            <p className="text-sm" style={{color: 'var(--text-medium-brown)'}}>
              No active therapy cycle
            </p>
          </CardContent>
        </Card>
      </Link>
    );
  }

  const phaseInfo = phaseColors[progress.current_phase];
  const completedMilestones = progress.milestones?.filter(m => m.completed).length || 0;
  const totalMilestones = progress.milestones?.length || 0;

  return (
    <Link to={createPageUrl("Progress")}>
      <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl border-0 h-full" 
            style={{backgroundColor: 'var(--background-warm-white)', boxShadow: 'var(--card-shadow)'}}>
        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-bold flex items-center gap-2" 
                    style={{color: 'var(--text-rich-brown)'}}>
            <Activity className="w-6 h-6" style={{color: 'var(--primary-sage)'}} />
            Therapy Progress
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Current Therapy Cycle */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg" style={{color: 'var(--text-rich-brown)'}}>
                {progress.therapy_cycle_name}
              </h3>
              <Badge className={`${phaseInfo.bg} ${phaseInfo.text} px-3 py-1`}>
                {phaseInfo.name}
              </Badge>
            </div>

            {/* Overall Progress */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span style={{color: 'var(--text-medium-brown)'}}>Overall Progress</span>
                <span className="font-semibold" style={{color: 'var(--text-rich-brown)'}}>
                  {progress.overall_progress_percentage}%
                </span>
              </div>
              <Progress 
                value={progress.overall_progress_percentage} 
                className="h-3 bg-gray-100"
                style={{
                  '--progress-background': `linear-gradient(90deg, var(--primary-sage), var(--secondary-amber))`,
                }}
              />
            </div>
          </div>

          {/* Sessions Progress */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl" style={{backgroundColor: 'var(--background-cream)'}}>
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4" style={{color: 'var(--primary-sage)'}} />
                <span className="text-sm font-medium" style={{color: 'var(--text-medium-brown)'}}>
                  Sessions
                </span>
              </div>
              <div className="text-2xl font-bold" style={{color: 'var(--text-rich-brown)'}}>
                {progress.completed_sessions}
                <span className="text-sm font-normal text-opacity-60">
                  /{progress.total_sessions}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-xl" style={{backgroundColor: 'var(--background-cream)'}}>
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4" style={{color: 'var(--secondary-amber)'}} />
                <span className="text-sm font-medium" style={{color: 'var(--text-medium-brown)'}}>
                  Milestones
                </span>
              </div>
              <div className="text-2xl font-bold" style={{color: 'var(--text-rich-brown)'}}>
                {completedMilestones}
                <span className="text-sm font-normal text-opacity-60">
                  /{totalMilestones}
                </span>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          {progress.milestones && (
            <div className="space-y-3">
              <h4 className="font-semibold text-sm flex items-center gap-2" 
                  style={{color: 'var(--text-rich-brown)'}}>
                <TrendingUp className="w-4 h-4" />
                Next Steps
              </h4>
              
              <div className="space-y-2">
                {progress.milestones
                  .filter(m => !m.completed)
                  .slice(0, 2)
                  .map((milestone, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg border border-opacity-20" 
                    style={{
                      backgroundColor: 'var(--background-cream)',
                      borderColor: 'var(--primary-sage)',
                    }}
                  >
                    <div className="w-2 h-2 rounded-full" 
                         style={{backgroundColor: 'var(--secondary-amber)'}} />
                    <div className="flex-1">
                      <p className="text-sm font-medium" style={{color: 'var(--text-rich-brown)'}}>
                        {milestone.name}
                      </p>
                      <p className="text-xs" style={{color: 'var(--text-medium-brown)'}}>
                        Target: {new Date(milestone.target_date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
