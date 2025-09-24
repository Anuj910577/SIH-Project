import React, { useState, useEffect } from 'react';
import { TherapySession, User } from '@/entities/all';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, User as UserIcon, Plus } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function SessionsPage() {
    const [sessions, setSessions] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadSessions = async () => {
            try {
                const currentUser = await User.me();
                const userSessions = await TherapySession.filter({ patient_email: currentUser.email }, '-session_date');
                setSessions(userSessions);
            } catch (error) {
                console.error("Failed to load sessions:", error);
            } finally {
                setIsLoading(false);
            }
        };
        loadSessions();
    }, []);

    const therapyColors = {
        scheduled: 'border-l-4 border-blue-500',
        completed: 'border-l-4 border-green-500',
        cancelled: 'border-l-4 border-red-500',
    };

    return (
        <div className="p-6 space-y-6" style={{backgroundColor: 'var(--background-cream)'}}>
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold" style={{color: 'var(--text-rich-brown)'}}>My Therapy Sessions</h1>
                <Link to={createPageUrl("Dashboard")}>
                    <Button className="text-white" style={{backgroundColor: 'var(--primary-sage)'}}><Plus className="w-4 h-4 mr-2" /> Schedule New</Button>
                </Link>
            </div>
            <Card className="border-0" style={{backgroundColor: 'var(--background-warm-white)', boxShadow: 'var(--card-shadow)'}}>
                <CardHeader>
                    <CardTitle>All Sessions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {isLoading ? (
                        <p>Loading sessions...</p>
                    ) : sessions.length === 0 ? (
                        <p>No sessions found.</p>
                    ) : (
                        sessions.map(session => (
                            <div key={session.id} className={`p-4 rounded-lg flex justify-between items-center ${therapyColors[session.status] || 'border-l-4 border-gray-300'}`} style={{backgroundColor: 'var(--background-cream)'}}>
                                <div>
                                    <h3 className="font-semibold capitalize">{session.therapy_type.replace('_', ' ')}</h3>
                                    <div className="text-sm text-gray-600 flex items-center gap-4 mt-1">
                                        <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {format(parseISO(session.session_date), 'MMM d, yyyy')}</span>
                                        <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {session.session_time}</span>
                                        <span className="flex items-center gap-1"><UserIcon className="w-4 h-4" /> {session.practitioner_name}</span>
                                    </div>
                                </div>
                                <Badge variant="outline" className="capitalize">{session.status}</Badge>
                            </div>
                        ))
                    )}
                </CardContent>
            </Card>
        </div>
    );
}