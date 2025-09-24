import React, { useState, useEffect } from 'react';
import { User } from '@/entities/all';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';

export default function ProfilePage() {
    const [user, setUser] = useState(null);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        const loadUser = async () => {
            const currentUser = await User.me();
            setUser(currentUser);
        };
        loadUser();
    }, []);

    const handlePrefChange = (pref, value) => {
        setUser(prev => ({
            ...prev,
            notification_preferences: {
                ...prev.notification_preferences,
                [pref]: value
            }
        }));
    };

    const handleFieldChange = (field, value) => {
        setUser(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await User.updateMyUserData({
                phone_number: user.phone_number,
                notification_preferences: user.notification_preferences,
                full_name: user.full_name
            });
        } catch (error) {
            console.error("Failed to save profile:", error);
        } finally {
            setIsSaving(false);
        }
    };

    if (!user) return <div className="p-6">Loading profile...</div>;

    return (
        <div className="p-6" style={{backgroundColor: 'var(--background-cream)'}}>
            <Card className="max-w-2xl mx-auto border-0" style={{backgroundColor: 'var(--background-warm-white)', boxShadow: 'var(--card-shadow)'}}>
                <CardHeader>
                    <CardTitle className="text-2xl">My Profile</CardTitle>
                    <CardDescription>Manage your personal details and notification settings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2"><Label htmlFor="name">Full Name</Label><Input id="name" value={user.full_name || ''} onChange={e => handleFieldChange('full_name', e.target.value)} /></div>
                    <div className="space-y-2"><Label htmlFor="email">Email Address</Label><Input id="email" value={user.email || ''} disabled /></div>
                    <div className="space-y-2"><Label htmlFor="phone">Phone Number</Label><Input id="phone" value={user.phone_number || ''} onChange={e => handleFieldChange('phone_number', e.target.value)} placeholder="For SMS alerts"/></div>
                    
                    <div className="space-y-4 pt-4 border-t">
                        <h4 className="font-semibold">Notification Preferences</h4>
                        <div className="flex items-center justify-between"><Label htmlFor="in_app">In-App Notifications</Label><Switch id="in_app" checked={user.notification_preferences?.in_app} onCheckedChange={(v) => handlePrefChange('in_app', v)} /></div>
                        <div className="flex items-center justify-between"><Label htmlFor="email_notif">Email Notifications</Label><Switch id="email_notif" checked={user.notification_preferences?.email} onCheckedChange={(v) => handlePrefChange('email', v)} /></div>
                        <div className="flex items-center justify-between"><Label htmlFor="sms">SMS Notifications</Label><Switch id="sms" checked={user.notification_preferences?.sms} onCheckedChange={(v) => handlePrefChange('sms', v)} /></div>
                    </div>
                    
                    <div className="flex justify-end pt-4"><Button onClick={handleSave} disabled={isSaving} className="text-white" style={{backgroundColor: 'var(--primary-sage)'}}>{isSaving ? 'Saving...' : 'Save Changes'}</Button></div>
                </CardContent>
            </Card>
        </div>
    );
}