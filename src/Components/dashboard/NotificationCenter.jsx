import React, { useState } from 'react';
import { Bell, AlertCircle, Info, Clock, CheckCircle, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { formatDistanceToNow } from 'date-fns';

const notificationIcons = {
  reminder: Clock,
  instruction: Info,
  alert: AlertCircle,
  wellness_tip: CheckCircle,
  appointment: Bell,
};

const priorityColors = {
  low: 'bg-gray-100 text-gray-800',
  medium: 'bg-blue-100 text-blue-800',
  high: 'bg-orange-100 text-orange-800',
  urgent: 'bg-red-100 text-red-800',
};

export default function NotificationCenter({ notifications, onMarkAsRead, onDismiss }) {
  const unreadNotifications = notifications.filter(n => !n.is_read).slice(0, 4);

  const getNotificationIcon = (type) => {
    const IconComponent = notificationIcons[type] || Bell;
    return IconComponent;
  };

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl border-0" 
          style={{backgroundColor: 'var(--background-warm-white)', boxShadow: 'var(--card-shadow)'}}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold flex items-center gap-2" 
                     style={{color: 'var(--text-rich-brown)'}}>
            <Bell className="w-6 h-6" style={{color: 'var(--secondary-amber)'}} />
            Notifications
            {unreadNotifications.length > 0 && (
              <Badge className="ml-2 px-2 py-1 text-xs" 
                     style={{backgroundColor: 'var(--secondary-amber)', color: 'white'}}>
                {unreadNotifications.length}
              </Badge>
            )}
          </CardTitle>
          <Link to={createPageUrl("Notifications")}>
            <Button variant="ghost" size="sm" className="text-xs" 
                    style={{color: 'var(--text-medium-brown)'}}>
              View All
            </Button>
          </Link>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {unreadNotifications.length === 0 ? (
          <div className="text-center py-8 space-y-3">
            <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center" 
                 style={{backgroundColor: 'var(--secondary-amber-light)', opacity: 0.3}}>
              <CheckCircle className="w-8 h-8" style={{color: 'var(--secondary-amber)'}} />
            </div>
            <p className="text-sm" style={{color: 'var(--text-medium-brown)'}}>
              You're all caught up! No new notifications.
            </p>
          </div>
        ) : (
          unreadNotifications.map((notification) => {
            const IconComponent = getNotificationIcon(notification.type);
            return (
              <div
                key={notification.id}
                className="group p-4 rounded-xl border border-opacity-10 hover:border-opacity-30 transition-all duration-300"
                style={{
                  backgroundColor: 'var(--background-cream)',
                  borderColor: 'var(--secondary-amber)',
                }}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 p-2 rounded-lg" 
                       style={{backgroundColor: 'var(--secondary-amber-light)', opacity: 0.8}}>
                    <IconComponent className="w-4 h-4" style={{color: 'var(--secondary-amber-dark)'}} />
                  </div>
                  
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-sm leading-tight" 
                          style={{color: 'var(--text-rich-brown)'}}>
                        {notification.title}
                      </h4>
                      <div className="flex items-center gap-2">
                        <Badge className={`text-xs px-2 py-1 ${priorityColors[notification.priority]}`}>
                          {notification.priority}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 h-auto"
                          onClick={() => onDismiss(notification.id)}
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                    
                    <p className="text-sm leading-relaxed" 
                       style={{color: 'var(--text-medium-brown)'}}>
                      {notification.message}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs" style={{color: 'var(--text-light-brown)'}}>
                        {formatDistanceToNow(new Date(notification.created_date), { addSuffix: true })}
                      </span>
                      
                      {notification.action_required && (
                        <Button
                          size="sm"
                          className="text-xs h-7 px-3"
                          style={{backgroundColor: 'var(--primary-sage)', color: 'white'}}
                          onClick={() => onMarkAsRead(notification.id)}
                        >
                          Take Action
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}