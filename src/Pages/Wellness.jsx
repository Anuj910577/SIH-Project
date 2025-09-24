import React, { useState, useEffect } from 'react';
import { WellnessTip } from '@/entities/all';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Leaf } from 'lucide-react';

export default function WellnessPage() {
    const [tips, setTips] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadTips = async () => {
            try {
                const allTips = await WellnessTip.list('-created_date');
                setTips(allTips);
            } catch (error) {
                console.error("Failed to load wellness tips:", error);
            } finally {
                setIsLoading(false);
            }
        };
        loadTips();
    }, []);

    const categoryColors = { diet: 'bg-green-100 text-green-800', lifestyle: 'bg-blue-100 text-blue-800', meditation: 'bg-purple-100 text-purple-800' };
    const doshaColors = { vata: 'bg-indigo-100 text-indigo-800', pitta: 'bg-red-100 text-red-800', kapha: 'bg-emerald-100 text-emerald-800', tridoshic: 'bg-amber-100 text-amber-800' };

    return (
        <div className="p-6 space-y-6" style={{backgroundColor: 'var(--background-cream)'}}>
            <h1 className="text-3xl font-bold" style={{color: 'var(--text-rich-brown)'}}>Ayurvedic Wellness Library</h1>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {isLoading ? (
                    <p>Loading tips...</p>
                ) : (
                    tips.map(tip => (
                        <Card key={tip.id} className="border-0" style={{backgroundColor: 'var(--background-warm-white)', boxShadow: 'var(--card-shadow)'}}>
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <CardTitle className="text-lg flex items-center gap-2"><Leaf className="w-5 h-5 text-green-600"/>{tip.title}</CardTitle>
                                    <div className="flex flex-col gap-1 items-end">
                                      <Badge className={`text-xs capitalize ${categoryColors[tip.category]}`}>{tip.category}</Badge>
                                      <Badge className={`text-xs capitalize ${doshaColors[tip.dosha_focus]}`}>{tip.dosha_focus}</Badge>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-gray-600">{tip.content}</p>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}