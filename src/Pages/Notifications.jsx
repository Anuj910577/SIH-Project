import React, { useState, useEffect } from 'react';
import { PatientNotification, User } from '@/entities/all';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bell, Clock } from 'lucide-react';
import { formatDistanceToNow, parseISO } from 'date-fns';

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const currentUser = await User.me();
                const userNotifications = await PatientNotification.filter({ patient_email: currentUser.email }, '-created_date');
                setNotifications(userNotifications);
            } catch (error) {
                console.error("Failed to load notifications:", error);
            } finally {
                setIsLoading(false);
            }
        };
        loadData();
    }, []);

    return (
        <div className="p-6 space-y-6" style={{backgroundColor: 'var(--background-cream)'}}>
            <h1 className="text-3xl font-bold" style={{color: 'var(--text-rich-brown)'}}>All Notifications</h1>
            <Card className="border-0" style={{backgroundColor: 'var(--background-warm-white)', boxShadow: 'var(--card-shadow)'}}>
                <CardHeader>
                    <CardTitle>Notification History</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    {isLoading ? (
                        <p>Loading...</p>
                    ) : notifications.length === 0 ? (
                        <p>No notifications yet.</p>
                    ) : (
                        notifications.map(n => (
                            <div key={n.id} className={`p-4 rounded-lg flex items-start gap-4 ${n.is_read ? 'opacity-60' : ''}`} style={{backgroundColor: 'var(--background-cream)'}}>
                                <Bell className="w-5 h-5 mt-1" style={{color: 'var(--secondary-amber)'}}/>
                                <div>
                                    <h3 className="font-semibold">{n.title}</h3>
                                    <p className="text-sm text-gray-600">{n.message}</p>
                                    <p className="text-xs text-gray-500 mt-2 flex items-center gap-1"><Clock className="w-3 h-3" />{formatDistanceToNow(parseISO(n.created_date), { addSuffix: true })}</p>
                                </div>
                            </div>
                        ))
                    )}
                </CardContent>
            </Card>
        </div>
    );
}