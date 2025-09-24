
import React, { useState, useEffect } from 'react';
import { User, TherapySession, PatientNotification, TherapyProgress, PatientFeedback, WellnessTip } from '@/entities/all';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

import UpcomingSessions from '../components/dashboard/UpcomingSessions';
import NotificationCenter from '../components/dashboard/NotificationCenter';
import TherapyTracker from '../Components/dashboard/TherapyTracker';
import HealthVisualization from '../Components/dashboard/HealthVisualization.jsx';
import QuickActions from '../components/dashboard/QuickActions';
import WellnessWidget from '../components/dashboard/WellnessWidget';
import SessionDetailsModal from '../components/modals/SessionDetailsModal';
import ScheduleSessionModal from '../components/modals/ScheduleSessionModal';
import ContactPractitionerModal from '../components/modals/ContactPractitionerModal';

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [progress, setProgress] = useState(null);
  const [feedbackData, setFeedbackData] = useState([]);
  const [wellnessTips, setWellnessTips] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [greeting, setGreeting] = useState('');

  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);

  useEffect(() => {
    loadDashboardData();
    setGreetingMessage();
  }, []);

  const setGreetingMessage = () => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 17) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  };

  const loadDashboardData = async () => {
    setIsLoading(true);
    try {
      const currentUser = await User.me();
      setUser(currentUser);

      const [ userSessions, userNotifications, userProgress, userFeedback, tips ] = await Promise.all([
        TherapySession.filter({ patient_email: currentUser.email }, '-session_date'),
        PatientNotification.filter({ patient_email: currentUser.email }, '-created_date', 10),
        TherapyProgress.filter({ patient_email: currentUser.email }, '-created_date', 1),
        PatientFeedback.filter({ patient_email: currentUser.email }, '-feedback_date', 30),
        WellnessTip.filter({ is_active: true }, '-created_date', 10)
      ]);

      setSessions(userSessions);
      setNotifications(userNotifications);
      setProgress(userProgress[0] || null);
      setFeedbackData(userFeedback);
      setWellnessTips(tips);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewSessionDetails = (session) => {
    setSelectedSession(session);
    setIsDetailsModalOpen(true);
  };

  const handleScheduleNew = () => {
    setSelectedSession(null);
    setIsScheduleModalOpen(true);
  };

  const handleRescheduleSession = (session) => {
    setIsDetailsModalOpen(false);
    setSelectedSession(session);
    setIsScheduleModalOpen(true);
  };

  const handleCancelSession = async (sessionId) => {
    await TherapySession.update(sessionId, { status: 'cancelled' });
    setIsDetailsModalOpen(false);
    loadDashboardData();
  };
  
  const handleMarkNotificationRead = (notificationId) => {
    PatientNotification.update(notificationId, { is_read: true });
    setNotifications(prev => prev.map(n => n.id === notificationId ? { ...n, is_read: true } : n));
  };

  const handleDismissNotification = (notificationId) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  const handleQuickAction = (action) => {
    switch (action) {
      case 'reschedule':
        // find next upcoming session to reschedule
        const nextSession = sessions.find(s => s.status === 'scheduled');
        if (nextSession) handleRescheduleSession(nextSession);
        else handleScheduleNew();
        break;
      case 'chat':
      case 'contact':
        setIsContactModalOpen(true);
        break;
      case 'log health':
        navigate(createPageUrl('Feedback'));
        break;
      case 'wellness':
        navigate(createPageUrl('Wellness'));
        break;
      default:
        break;
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-8" style={{backgroundColor: 'var(--background-cream)', minHeight: '100vh'}}>
        <div className="space-y-2">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-64" />
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-64 w-full rounded-2xl" />
            <Skeleton className="h-80 w-full rounded-2xl" />
          </div>
          <div className="space-y-6">
            <Skeleton className="h-64 w-full rounded-2xl" />
            <Skeleton className="h-48 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="p-6 space-y-8" style={{backgroundColor: 'var(--background-cream)', minHeight: '100vh'}}>
        {/* Welcome Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold" style={{color: 'var(--text-rich-brown)'}}>
            {greeting}, {user?.full_name?.split(' ')[0] || 'Patient'}
          </h1>
          <p className="text-lg" style={{color: 'var(--text-medium-brown)'}}>
            Welcome to your personalized Panchakarma wellness journey
          </p>
          
          {progress && (
            <div className="flex items-center gap-3 mt-4">
              <Badge className="px-3 py-2 text-sm" 
                     style={{backgroundColor: 'var(--primary-sage-light)', color: 'var(--text-rich-brown)'}}>
                Active: {progress.therapy_cycle_name}
              </Badge>
              <Badge variant="outline" className="px-3 py-2 text-sm">
                {progress.completed_sessions}/{progress.total_sessions} Sessions
              </Badge>
            </div>
          )}
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <UpcomingSessions 
              sessions={sessions}
              onViewDetails={handleViewSessionDetails}
              onScheduleNew={handleScheduleNew}
            />
            <HealthVisualization 
              feedbackData={feedbackData}
              onViewDetails={() => navigate(createPageUrl('Progress'))}
            />
            <TherapyTracker 
              progress={progress}
              onViewProgress={() => navigate(createPageUrl('Progress'))}
            />
          </div>

          {/* Right Column - Sidebar Content */}
          <div className="space-y-6">
            <NotificationCenter 
              notifications={notifications}
              onMarkAsRead={handleMarkNotificationRead}
              onDismiss={handleDismissNotification}
            />
            <QuickActions onActionClick={handleQuickAction} />
            <WellnessWidget 
              tips={wellnessTips}
              onViewAllTips={() => navigate(createPageUrl('Wellness'))}
            />
          </div>
        </div>
      </div>
      
      {/* Modals */}
      <SessionDetailsModal
        session={selectedSession}
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        onReschedule={handleRescheduleSession}
        onCancelSession={handleCancelSession}
      />
      <ScheduleSessionModal
        sessionToEdit={selectedSession}
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        onSessionScheduled={loadDashboardData}
        user={user}
      />
      <ContactPractitionerModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        user={user}
      />
    </>
  );
}
