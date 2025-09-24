import React, { useState } from 'react';
import { PatientFeedback, User } from '@/entities/all';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { format } from 'date-fns';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function FeedbackPage() {
    const navigate = useNavigate();
    const [feedback, setFeedback] = useState({
        energy_level: 5, stress_level: 5, digestion_quality: 5, sleep_quality: 5,
        improvements_noticed: '', side_effects: '', additional_notes: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const currentUser = await User.me();
            await PatientFeedback.create({
                ...feedback,
                patient_email: currentUser.email,
                feedback_date: format(new Date(), 'yyyy-MM-dd')
            });
            navigate(createPageUrl('Dashboard'));
        } catch (error) {
            console.error("Failed to submit feedback:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleSliderChange = (field, value) => {
        setFeedback(prev => ({...prev, [field]: value[0]}));
    };

    const handleTextChange = (field, value) => {
        setFeedback(prev => ({...prev, [field]: value}));
    };
    
    const renderSlider = (field, label) => (
        <div className="space-y-3">
            <div className="flex justify-between items-center"><Label htmlFor={field}>{label}</Label><span className="font-bold text-lg" style={{color: 'var(--primary-sage)'}}>{feedback[field]}</span></div>
            <Slider id={field} defaultValue={[feedback[field]]} max={10} min={1} step={1} onValueChange={(v) => handleSliderChange(field, v)} />
        </div>
    );

    return (
        <div className="p-6" style={{backgroundColor: 'var(--background-cream)'}}>
            <Card className="max-w-2xl mx-auto border-0" style={{backgroundColor: 'var(--background-warm-white)', boxShadow: 'var(--card-shadow)'}}>
                <CardHeader>
                    <CardTitle className="text-2xl">Daily Health Log</CardTitle>
                    <CardDescription>Log how you're feeling today. Your feedback helps us tailor your treatment.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {renderSlider('energy_level', 'Energy Level (1-10)')}
                        {renderSlider('stress_level', 'Stress Level (1-10)')}
                        {renderSlider('digestion_quality', 'Digestion Quality (1-10)')}
                        {renderSlider('sleep_quality', 'Sleep Quality (1-10)')}
                        <div className="space-y-2"><Label htmlFor="improvements">Improvements Noticed</Label><Textarea id="improvements" value={feedback.improvements_noticed} onChange={e => handleTextChange('improvements_noticed', e.target.value)} /></div>
                        <div className="space-y-2"><Label htmlFor="side_effects">Side Effects or Discomfort</Label><Textarea id="side_effects" value={feedback.side_effects} onChange={e => handleTextChange('side_effects', e.target.value)} /></div>
                        <div className="flex justify-end gap-3"><Button type="button" variant="outline" onClick={() => navigate(createPageUrl('Dashboard'))}>Cancel</Button><Button type="submit" disabled={isSubmitting} className="text-white" style={{backgroundColor: 'var(--primary-sage)'}}>{isSubmitting ? 'Saving...' : 'Submit Feedback'}</Button></div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}