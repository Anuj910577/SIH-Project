import React, { useState, useEffect } from 'react';
import { TherapyProgress, User } from '@/entities/all';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Circle, Target, Calendar, TrendingUp } from 'lucide-react';
import { Progress as ProgressBar } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const phaseColors = {
  purvakarma: { 
    bg: 'bg-yellow-100', 
    text: 'text-yellow-800', 
    border: 'border-yellow-200',
    gradient: 'from-yellow-400 to-amber-500',
    name: 'Purvakarma (Preparation)',
    description: 'Body preparation phase'
  },
  pradhanakarma: { 
    bg: 'bg-green-100', 
    text: 'text-green-800', 
    border: 'border-green-200',
    gradient: 'from-green-400 to-emerald-500',
    name: 'Pradhanakarma (Main Treatment)',
    description: 'Core detox therapies'
  },
  paschatkarma: { 
    bg: 'bg-blue-100', 
    text: 'text-blue-800', 
    border: 'border-blue-200',
    gradient: 'from-blue-400 to-indigo-500',
    name: 'Paschatkarma (Recovery)',
    description: 'Post-treatment care'
  }
};

export default function ProgressPage() {
    const [progress, setProgress] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const currentUser = await User.me();
                const [userProgress] = await TherapyProgress.filter({ patient_email: currentUser.email }, '-created_date', 1);
                setProgress(userProgress);
            } catch (error) {
                console.error("Failed to load progress:", error);
            } finally {
                setIsLoading(false);
            }
        };
        loadData();
    }, []);

    if (isLoading) {
        return (
            <div className="p-6 space-y-6" style={{backgroundColor: 'var(--background-cream)'}}>
                <div className="animate-pulse space-y-6">
                    <div className="h-8 w-64 bg-gray-200 rounded"></div>
                    <div className="h-4 w-96 bg-gray-200 rounded"></div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="h-64 bg-gray-200 rounded-xl"></div>
                        <div className="h-64 bg-gray-200 rounded-xl"></div>
                    </div>
                </div>
            </div>
        );
    }

    if (!progress) {
        return (
            <div className="p-6 space-y-6" style={{backgroundColor: 'var(--background-cream)'}}>
                <div className="text-center py-12 space-y-6">
                    <div className="w-24 h-24 mx-auto rounded-full flex items-center justify-center" 
                         style={{backgroundColor: 'var(--primary-sage-light)', opacity: 0.3}}>
                        <Target className="w-12 h-12" style={{color: 'var(--primary-sage)'}} />
                    </div>
                    <div className="space-y-2">
                        <h1 className="text-2xl font-bold" style={{color: 'var(--text-rich-brown)'}}>
                            No Active Therapy Cycle
                        </h1>
                        <p className="text-lg" style={{color: 'var(--text-medium-brown)'}}>
                            Start your Panchakarma journey by scheduling your first session.
                        </p>
                    </div>
                    <Link to={createPageUrl('Dashboard')}>
                        <Button size="lg" style={{backgroundColor: 'var(--primary-sage)', color: 'white'}}>
                            Go to Dashboard
                        </Button>
                    </Link>
                </div>
            </div>
        );
    }

    const phaseInfo = phaseColors[progress.current_phase];
    const completedMilestones = progress.milestones?.filter(m => m.completed).length || 0;
    const totalMilestones = progress.milestones?.length || 0;

    return (
        <div className="p-6 space-y-8" style={{backgroundColor: 'var(--background-cream)'}}>
            {/* Header */}
            <div className="space-y-4">
                <h1 className="text-3xl font-bold" style={{color: 'var(--text-rich-brown)'}}>
                    {progress.therapy_cycle_name}
                </h1>
                <div className="flex items-center gap-4">
                    <Badge className={`${phaseInfo.bg} ${phaseInfo.text} px-4 py-2 text-sm font-medium`}>
                        {phaseInfo.name}
                    </Badge>
                    <span className="text-sm" style={{color: 'var(--text-medium-brown)'}}>
                        {phaseInfo.description}
                    </span>
                </div>
            </div>

            {/* Overall Progress */}
            <Card className="border-0" style={{backgroundColor: 'var(--background-warm-white)', boxShadow: 'var(--card-shadow)'}}>
                <CardContent className="p-6 space-y-4">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold" style={{color: 'var(--text-rich-brown)'}}>
                            Overall Progress
                        </h3>
                        <span className="text-2xl font-bold" style={{color: 'var(--primary-sage)'}}>
                            {progress.overall_progress_percentage}%
                        </span>
                    </div>
                    <ProgressBar 
                        value={progress.overall_progress_percentage} 
                        className="h-4"
                        style={{
                            '--progress-background': `linear-gradient(90deg, var(--primary-sage), var(--secondary-amber))`,
                        }}
                    />
                    <div className="grid grid-cols-2 gap-4 mt-6">
                        <div className="text-center p-4 rounded-lg" style={{backgroundColor: 'var(--background-cream)'}}>
                            <div className="text-2xl font-bold mb-1" style={{color: 'var(--primary-sage)'}}>
                                {progress.completed_sessions}
                            </div>
                            <div className="text-sm" style={{color: 'var(--text-medium-brown)'}}>
                                Sessions Completed
                            </div>
                        </div>
                        <div className="text-center p-4 rounded-lg" style={{backgroundColor: 'var(--background-cream)'}}>
                            <div className="text-2xl font-bold mb-1" style={{color: 'var(--secondary-amber)'}}>
                                {progress.total_sessions - progress.completed_sessions}
                            </div>
                            <div className="text-sm" style={{color: 'var(--text-medium-brown)'}}>
                                Sessions Remaining
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Milestones */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Completed Milestones */}
                <Card className="border-0" style={{backgroundColor: 'var(--background-warm-white)', boxShadow: 'var(--card-shadow)'}}>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <CheckCircle className="w-5 h-5" style={{color: 'var(--primary-sage)'}} />
                            Completed Milestones ({completedMilestones})
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {progress.milestones?.filter(m => m.completed).map((milestone, index) => (
                            <div key={index} className="flex items-start gap-3 p-3 rounded-lg" 
                                 style={{backgroundColor: 'var(--background-cream)'}}>
                                <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" style={{color: 'var(--primary-sage)'}} />
                                <div className="flex-1">
                                    <h4 className="font-semibold text-sm" style={{color: 'var(--text-rich-brown)'}}>
                                        {milestone.name}
                                    </h4>
                                    <p className="text-sm mt-1" style={{color: 'var(--text-medium-brown)'}}>
                                        {milestone.description}
                                    </p>
                                    <p className="text-xs mt-2 flex items-center gap-1" style={{color: 'var(--text-light-brown)'}}>
                                        <Calendar className="w-3 h-3" />
                                        Completed: {new Date(milestone.completed_date).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                        )) || (
                            <p className="text-center py-6 text-sm" style={{color: 'var(--text-medium-brown)'}}>
                                No milestones completed yet
                            </p>
                        )}
                    </CardContent>
                </Card>

                {/* Upcoming Milestones */}
                <Card className="border-0" style={{backgroundColor: 'var(--background-warm-white)', boxShadow: 'var(--card-shadow)'}}>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <TrendingUp className="w-5 h-5" style={{color: 'var(--secondary-amber)'}} />
                            Upcoming Milestones ({totalMilestones - completedMilestones})
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {progress.milestones?.filter(m => !m.completed).map((milestone, index) => (
                            <div key={index} className="flex items-start gap-3 p-3 rounded-lg border border-opacity-20" 
                                 style={{backgroundColor: 'var(--background-cream)', borderColor: 'var(--secondary-amber)'}}>
                                <Circle className="w-5 h-5 mt-0.5 flex-shrink-0" style={{color: 'var(--secondary-amber)'}} />
                                <div className="flex-1">
                                    <h4 className="font-semibold text-sm" style={{color: 'var(--text-rich-brown)'}}>
                                        {milestone.name}
                                    </h4>
                                    <p className="text-sm mt-1" style={{color: 'var(--text-medium-brown)'}}>
                                        {milestone.description}
                                    </p>
                                    <p className="text-xs mt-2 flex items-center gap-1" style={{color: 'var(--secondary-amber-dark)'}}>
                                        <Target className="w-3 h-3" />
                                        Target: {new Date(milestone.target_date).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                        )) || (
                            <p className="text-center py-6 text-sm" style={{color: 'var(--text-medium-brown)'}}>
                                All milestones completed!
                            </p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}