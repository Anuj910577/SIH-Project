import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PatientMessage } from '@/entities/PatientMessage';
import { CheckCircle, MessageSquare, AlertCircle } from 'lucide-react';

const messageTypes = [
  { value: 'general', label: 'General Question', description: 'Ask about treatment or wellness' },
  { value: 'urgent', label: 'Urgent Health Concern', description: 'Requires immediate attention' },
  { value: 'appointment_request', label: 'Appointment Request', description: 'Schedule or reschedule sessions' },
  { value: 'feedback', label: 'Treatment Feedback', description: 'Share your experience' }
];

const practitioners = [
  { email: 'dr.priya@clinic.com', name: 'Dr. Priya Sharma', specialization: 'Panchakarma Specialist' },
  { email: 'dr.raj@clinic.com', name: 'Dr. Raj Kumar', specialization: 'Ayurvedic Physician' },
  { email: 'dr.meera@clinic.com', name: 'Dr. Meera Patel', specialization: 'Detox Therapist' }
];

export default function ContactPractitionerModal({ isOpen, onClose, user }) {
  const [formData, setFormData] = useState({
    subject: '',
    message: '',
    message_type: 'general',
    practitioner_email: '',
    priority: 'normal'
  });
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError(''); // Clear error when user makes changes
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.subject.trim()) {
      setError('Please enter a subject for your message');
      return;
    }
    if (!formData.message.trim()) {
      setError('Please enter your message');
      return;
    }
    if (!formData.practitioner_email) {
      setError('Please select a practitioner');
      return;
    }

    setIsSending(true);
    setError('');
    
    try {
      await PatientMessage.create({
        ...formData,
        patient_email: user?.email || '',
      });
      
      setIsSent(true);
      
      // Reset form and close modal after success message
      setTimeout(() => {
        setIsSent(false);
        setFormData({
          subject: '',
          message: '',
          message_type: 'general',
          practitioner_email: '',
          priority: 'normal'
        });
        onClose();
      }, 2500);
      
    } catch (error) {
      console.error("Failed to send message:", error);
      setError('Failed to send message. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  const handleClose = () => {
    if (!isSending) {
      setIsSent(false);
      setError('');
      onClose();
    }
  };

  const selectedMessageType = messageTypes.find(type => type.value === formData.message_type);

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg" style={{backgroundColor: 'var(--background-cream)'}}>
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2" 
                       style={{color: 'var(--text-rich-brown)'}}>
            <MessageSquare className="w-6 h-6" style={{color: 'var(--primary-sage)'}} />
            Contact Your Care Team
          </DialogTitle>
          <DialogDescription>
            Send a secure message to your practitioner. For medical emergencies, please call the clinic directly at (555) 123-4567.
          </DialogDescription>
        </DialogHeader>

        {isSent ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center" 
                 style={{backgroundColor: 'var(--primary-sage-light)'}}>
              <CheckCircle className="w-8 h-8" style={{color: 'var(--primary-sage)'}} />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2" style={{color: 'var(--text-rich-brown)'}}>
                Message Sent Successfully!
              </h3>
              <p className="text-sm" style={{color: 'var(--text-medium-brown)'}}>
                Your practitioner will review your message and respond within 24 hours.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            {/* Error Display */}
            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-red-500 mt-0.5" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {/* Practitioner Selection */}
            <div className="space-y-2">
              <Label htmlFor="practitioner">Select Practitioner</Label>
              <Select 
                value={formData.practitioner_email} 
                onValueChange={(value) => handleChange('practitioner_email', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose your practitioner" />
                </SelectTrigger>
                <SelectContent>
                  {practitioners.map((practitioner) => (
                    <SelectItem key={practitioner.email} value={practitioner.email}>
                      <div className="flex flex-col">
                        <span className="font-medium">{practitioner.name}</span>
                        <span className="text-xs text-gray-500">{practitioner.specialization}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Message Type */}
            <div className="space-y-2">
              <Label htmlFor="message_type">Message Type</Label>
              <Select 
                value={formData.message_type} 
                onValueChange={(value) => handleChange('message_type', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {messageTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex flex-col">
                        <span className="font-medium">{type.label}</span>
                        <span className="text-xs text-gray-500">{type.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Priority for urgent messages */}
            {formData.message_type === 'urgent' && (
              <div className="space-y-2">
                <Label htmlFor="priority">Priority Level</Label>
                <Select 
                  value={formData.priority} 
                  onValueChange={(value) => handleChange('priority', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High Priority</SelectItem>
                    <SelectItem value="urgent">Urgent - Same Day Response</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Subject */}
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                value={formData.subject}
                onChange={(e) => handleChange('subject', e.target.value)}
                placeholder={`${selectedMessageType?.label || 'Enter subject'}`}
                maxLength={100}
              />
            </div>

            {/* Message */}
            <div className="space-y-2">
              <Label htmlFor="message">Your Message</Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Describe your question, concern, or feedback in detail..."
                rows={6}
                maxLength={1000}
              />
              <div className="text-xs text-right" style={{color: 'var(--text-light-brown)'}}>
                {formData.message.length}/1000 characters
              </div>
            </div>

            <DialogFooter className="mt-6 gap-3">
              <Button type="button" variant="outline" onClick={handleClose} disabled={isSending}>
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={isSending} 
                className="text-white" 
                style={{backgroundColor: 'var(--primary-sage)'}}
              >
                {isSending ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}