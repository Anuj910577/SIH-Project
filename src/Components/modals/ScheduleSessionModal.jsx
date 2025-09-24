import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TherapySession } from '@/entities/TherapySession';

const therapyTypes = ["abhyanga", "shirodhara", "panchakarma_detox", "nasya", "basti", "virechana", "vamana", "raktamokshana"];
const practitioners = ["Dr. Priya Sharma", "Dr. Raj Kumar", "Dr. Meera Patel"];

export default function ScheduleSessionModal({ sessionToEdit, isOpen, onClose, onSessionScheduled, user }) {
  const [formData, setFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (sessionToEdit) {
      setFormData({ ...sessionToEdit });
    } else {
      setFormData({
        patient_email: user?.email,
        therapy_type: '',
        session_date: '',
        session_time: '',
        practitioner_name: '',
        duration_minutes: 60,
      });
    }
  }, [sessionToEdit, isOpen, user]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (sessionToEdit?.id) {
        await TherapySession.update(sessionToEdit.id, formData);
      } else {
        await TherapySession.create(formData);
      }
      onSessionScheduled();
      onClose();
    } catch (error) {
      console.error("Failed to schedule session:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent style={{backgroundColor: 'var(--background-cream)'}}>
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold" style={{color: 'var(--text-rich-brown)'}}>
            {sessionToEdit ? 'Reschedule Session' : 'Schedule a New Session'}
          </DialogTitle>
          <DialogDescription>
            {sessionToEdit ? 'Modify the details for your upcoming session.' : 'Book a new therapy session with one of our practitioners.'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="therapy_type">Therapy Type</Label>
            <Select value={formData.therapy_type} onValueChange={(v) => handleChange('therapy_type', v)}>
              <SelectTrigger><SelectValue placeholder="Select a therapy" /></SelectTrigger>
              <SelectContent>{therapyTypes.map(type => <SelectItem key={type} value={type} className="capitalize">{type.replace('_', ' ')}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="session_date">Date</Label>
              <Input id="session_date" type="date" value={formData.session_date} onChange={(e) => handleChange('session_date', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="session_time">Time</Label>
              <Input id="session_time" type="time" value={formData.session_time} onChange={(e) => handleChange('session_time', e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="practitioner_name">Practitioner</Label>
            <Select value={formData.practitioner_name} onValueChange={(v) => handleChange('practitioner_name', v)}>
              <SelectTrigger><SelectValue placeholder="Select a practitioner" /></SelectTrigger>
              <SelectContent>{practitioners.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <DialogFooter className="mt-6">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" disabled={isSubmitting} className="text-white" style={{backgroundColor: 'var(--primary-sage)'}}>
              {isSubmitting ? 'Saving...' : 'Confirm Session'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}