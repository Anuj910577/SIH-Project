import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, User, MapPin, FileText, X, Edit, Bell } from 'lucide-react';
import { format, parseISO } from 'date-fns';

const therapyTypes = {
  abhyanga: { name: 'Abhyanga', color: 'bg-green-100 text-green-800' },
  shirodhara: { name: 'Shirodhara', color: 'bg-blue-100 text-blue-800' },
  panchakarma_detox: { name: 'Panchakarma Detox', color: 'bg-purple-100 text-purple-800' },
  nasya: { name: 'Nasya', color: 'bg-yellow-100 text-yellow-800' },
  basti: { name: 'Basti', color: 'bg-orange-100 text-orange-800' },
  virechana: { name: 'Virechana', color: 'bg-red-100 text-red-800' },
  vamana: { name: 'Vamana', color: 'bg-indigo-100 text-indigo-800' },
  raktamokshana: { name: 'Raktamokshana', color: 'bg-pink-100 text-pink-800' },
};

export default function SessionDetailsModal({ session, isOpen, onClose, onReschedule, onCancelSession }) {
  if (!session) return null;

  const therapy = therapyTypes[session.therapy_type] || {};

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg p-8" style={{backgroundColor: 'var(--background-cream)'}}>
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-3" style={{color: 'var(--text-rich-brown)'}}>
            <Calendar className="w-6 h-6" style={{color: 'var(--primary-sage)'}} />
            Session Details
          </DialogTitle>
        </DialogHeader>

        <div className="mt-4 space-y-6">
          <div className="p-4 rounded-xl" style={{backgroundColor: 'var(--background-warm-white)'}}>
            <h3 className="font-bold text-xl mb-2" style={{color: 'var(--text-rich-brown)'}}>{therapy.name}</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge className={therapy.color}>{session.duration_minutes} min</Badge>
              <Badge variant="outline" className="capitalize">{session.status}</Badge>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm" style={{color: 'var(--text-medium-brown)'}}>
              <div className="flex items-center gap-2"><Calendar className="w-4 h-4"/> <span>{format(parseISO(session.session_date), 'EEEE, MMM d, yyyy')}</span></div>
              <div className="flex items-center gap-2"><Clock className="w-4 h-4"/> <span>{session.session_time}</span></div>
              <div className="flex items-center gap-2"><User className="w-4 h-4"/> <span>{session.practitioner_name}</span></div>
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4"/> <span>{session.location}</span></div>
            </div>
          </div>

          {session.pre_session_instructions?.length > 0 && (
            <div>
              <h4 className="font-semibold mb-2 flex items-center gap-2" style={{color: 'var(--text-rich-brown)'}}><Bell className="w-4 h-4" /> Pre-Session Instructions</h4>
              <ul className="list-disc list-inside space-y-1 text-sm" style={{color: 'var(--text-medium-brown)'}}>
                {session.pre_session_instructions.map((inst, i) => <li key={i}>{inst}</li>)}
              </ul>
            </div>
          )}

          {session.notes && (
            <div>
              <h4 className="font-semibold mb-2 flex items-center gap-2" style={{color: 'var(--text-rich-brown)'}}><FileText className="w-4 h-4" /> Practitioner Notes</h4>
              <p className="text-sm p-3 rounded-lg" style={{backgroundColor: 'var(--background-warm-white)', color: 'var(--text-medium-brown)'}}>{session.notes}</p>
            </div>
          )}
        </div>

        <DialogFooter className="mt-6 gap-3">
          <Button variant="outline" onClick={() => onCancelSession(session.id)} className="flex items-center gap-2">
            <X className="w-4 h-4" /> Cancel Session
          </Button>
          <Button onClick={() => onReschedule(session)} className="flex items-center gap-2 text-white" style={{backgroundColor: 'var(--primary-sage)'}}>
            <Edit className="w-4 h-4" /> Reschedule
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}