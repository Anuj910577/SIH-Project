import React, { useState, useEffect } from 'react';
import { PatientMessage, User } from '@/entities/all';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MessageSquare, Clock, CheckCircle, Reply } from 'lucide-react';
import { formatDistanceToNow, parseISO } from 'date-fns';

const statusColors = {
  sent: 'bg-blue-100 text-blue-800',
  read: 'bg-yellow-100 text-yellow-800',
  replied: 'bg-green-100 text-green-800'
};

const priorityColors = {
  low: 'bg-gray-100 text-gray-800',
  normal: 'bg-blue-100 text-blue-800',
  high: 'bg-orange-100 text-orange-800',
  urgent: 'bg-red-100 text-red-800'
};

const messageTypeLabels = {
  general: 'General Question',
  urgent: 'Urgent Health Concern',
  appointment_request: 'Appointment Request',
  feedback: 'Treatment Feedback'
};

export default function MessagesPage() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadMessages = async () => {
      try {
        const currentUser = await User.me();
        const userMessages = await PatientMessage.filter(
          { patient_email: currentUser.email }, 
          '-created_date'
        );
        setMessages(userMessages);
      } catch (error) {
        console.error('Failed to load messages:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadMessages();
  }, []);

  return (
    <div className="p-6 space-y-6" style={{backgroundColor: 'var(--background-cream)'}}>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold" style={{color: 'var(--text-rich-brown)'}}>
          My Messages
        </h1>
        <Badge variant="outline" className="px-3 py-1">
          {messages.length} Total Messages
        </Badge>
      </div>

      <Card className="border-0" style={{backgroundColor: 'var(--background-warm-white)', boxShadow: 'var(--card-shadow)'}}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" style={{color: 'var(--primary-sage)'}} />
            Message History
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {isLoading ? (
            <p className="text-center py-8" style={{color: 'var(--text-medium-brown)'}}>
              Loading messages...
            </p>
          ) : messages.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <MessageSquare className="w-16 h-16 mx-auto opacity-30" 
                           style={{color: 'var(--primary-sage)'}} />
              <p style={{color: 'var(--text-medium-brown)'}}>
                No messages yet. Contact your practitioner from the dashboard.
              </p>
            </div>
          ) : (
            messages.map((message) => (
              <Card key={message.id} className="border border-opacity-20" 
                    style={{backgroundColor: 'var(--background-cream)', borderColor: 'var(--primary-sage)'}}>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <h3 className="font-semibold text-lg" style={{color: 'var(--text-rich-brown)'}}>
                          {message.subject}
                        </h3>
                        <div className="flex items-center gap-2 text-sm" style={{color: 'var(--text-medium-brown)'}}>
                          <span>To: {message.practitioner_email}</span>
                          <span>•</span>
                          <span className="capitalize">{messageTypeLabels[message.message_type]}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <Badge className={`text-xs ${statusColors[message.status]}`}>
                          {message.status}
                        </Badge>
                        {message.priority !== 'normal' && (
                          <Badge className={`text-xs ${priorityColors[message.priority]}`}>
                            {message.priority}
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Message Content */}
                    <div className="p-3 rounded-lg" style={{backgroundColor: 'var(--background-warm-white)'}}>
                      <p className="text-sm leading-relaxed" style={{color: 'var(--text-rich-brown)'}}>
                        {message.message}
                      </p>
                    </div>

                    {/* Reply if exists */}
                    {message.reply_message && (
                      <div className="border-l-4 pl-4 ml-4" style={{borderColor: 'var(--secondary-amber)'}}>
                        <div className="flex items-center gap-2 mb-2">
                          <Reply className="w-4 h-4" style={{color: 'var(--secondary-amber)'}} />
                          <span className="font-semibold text-sm" style={{color: 'var(--text-rich-brown)'}}>
                            Practitioner Reply
                          </span>
                          <span className="text-xs" style={{color: 'var(--text-medium-brown)'}}>
                            {formatDistanceToNow(parseISO(message.replied_date), { addSuffix: true })}
                          </span>
                        </div>
                        <p className="text-sm p-3 rounded-lg" 
                           style={{backgroundColor: 'var(--secondary-amber-light)', color: 'var(--text-rich-brown)'}}>
                          {message.reply_message}
                        </p>
                      </div>
                    )}

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-2 border-t border-opacity-10" 
                         style={{borderColor: 'var(--primary-sage)'}}>
                      <span className="text-xs flex items-center gap-1" style={{color: 'var(--text-light-brown)'}}>
                        <Clock className="w-3 h-3" />
                        Sent {formatDistanceToNow(parseISO(message.created_date), { addSuffix: true })}
                      </span>
                      
                      {message.status === 'replied' && (
                        <div className="flex items-center gap-1 text-xs" style={{color: 'var(--primary-sage)'}}>
                          <CheckCircle className="w-3 h-3" />
                          Resolved
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}