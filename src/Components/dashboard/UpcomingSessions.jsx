import React, { useState } from 'react';
import { Calendar, Clock, User, MapPin, ChevronRight, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { format, isToday, isTomorrow, parseISO } from 'date-fns';

const therapyTypes = {
  abhyanga: { name: 'Abhyanga', color: 'bg-green-100 text-green-800', icon: '🌿' },
  shirodhara: { name: 'Shirodhara', color: 'bg-blue-100 text-blue-800', icon: '💧' },
  panchakarma_detox: { name: 'Panchakarma Detox', color: 'bg-purple-100 text-purple-800', icon: '🧘' },
  nasya: { name: 'Nasya', color: 'bg-yellow-100 text-yellow-800', icon: '🌸' },
  basti: { name: 'Basti', color: 'bg-orange-100 text-orange-800', icon: '🍯' },
  virechana: { name: 'Virechana', color: 'bg-red-100 text-red-800', icon: '🌺' },
  vamana: { name: 'Vamana', color: 'bg-indigo-100 text-indigo-800', icon: '🌊' },
  raktamokshana: { name: 'Raktamokshana', color: 'bg-pink-100 text-pink-800', icon: '🔬' },
};

export default function UpcomingSessions({ sessions, onViewDetails, onScheduleNew }) {
  const [viewMode, setViewMode] = useState('list');

  const getDateLabel = (dateString) => {
    const date = parseISO(dateString);
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    return format(date, 'MMM d, yyyy');
  };

  const upcomingSessions = sessions
    .filter(session => session.status === 'scheduled')
    .sort((a, b) => new Date(a.session_date) - new Date(b.session_date))
    .slice(0, 3);

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl border-0" 
          style={{backgroundColor: 'var(--background-warm-white)', boxShadow: 'var(--card-shadow)'}}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold flex items-center gap-2" 
                     style={{color: 'var(--text-rich-brown)'}}>
            <Calendar className="w-6 h-6" style={{color: 'var(--primary-sage)'}} />
            Upcoming Sessions
          </CardTitle>
          <div className="flex items-center gap-2">
            <Link to={createPageUrl("Sessions")}>
              <Button variant="outline" size="sm" className="text-xs">
                View All
              </Button>
            </Link>
            <Button size="sm" className="text-xs text-white" 
                    style={{backgroundColor: 'var(--primary-sage)'}}
                    onClick={onScheduleNew}>
              <Plus className="w-4 h-4 mr-1" />
              Schedule
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {upcomingSessions.length === 0 ? (
          <div className="text-center py-8 space-y-3">
            <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center" 
                 style={{backgroundColor: 'var(--primary-sage-light)', opacity: 0.3}}>
              <Calendar className="w-8 h-8" style={{color: 'var(--primary-sage)'}} />
            </div>
            <p className="text-sm" style={{color: 'var(--text-medium-brown)'}}>
              No upcoming sessions scheduled
            </p>
            <Button size="sm" style={{backgroundColor: 'var(--primary-sage)', color: 'white'}} onClick={onScheduleNew}>
              Schedule Your First Session
            </Button>
          </div>
        ) : (
          upcomingSessions.map((session) => {
            const therapy = therapyTypes[session.therapy_type];
            return (
              <div
                key={session.id}
                className="group p-4 rounded-2xl border border-opacity-20 hover:border-opacity-40 cursor-pointer transition-all duration-300 hover:shadow-lg"
                style={{
                  backgroundColor: 'var(--background-cream)',
                  borderColor: 'var(--primary-sage)',
                }}
                onClick={() => onViewDetails(session)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">{therapy?.icon}</div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-base" style={{color: 'var(--text-rich-brown)'}}>
                          {therapy?.name}
                        </h3>
                        <Badge className={`text-xs px-2 py-1 ${therapy?.color}`}>
                          {session.duration_minutes}min
                        </Badge>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm" 
                           style={{color: 'var(--text-medium-brown)'}}>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span className="font-medium">{getDateLabel(session.session_date)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{session.session_time}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          <span>{session.practitioner_name}</span>
                        </div>
                        {session.location && (
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span>{session.location}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-200" 
                              style={{color: 'var(--primary-sage)'}} />
                </div>
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}