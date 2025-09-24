
import React, { useState } from 'react';
import { TrendingUp, Activity, Brain, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { format, subDays } from 'date-fns';

const healthMetrics = [
  { key: 'energy_level', name: 'Energy', icon: Zap, color: '#D4A574', bgColor: 'bg-amber-100' },
  { key: 'stress_level', name: 'Stress', icon: Brain, color: '#8B9C6B', bgColor: 'bg-green-100', inverse: true },
  { key: 'digestion_quality', name: 'Digestion', icon: Activity, color: '#4A5C3A', bgColor: 'bg-emerald-100' },
  { key: 'sleep_quality', name: 'Sleep', icon: TrendingUp, color: '#6B7D4A', bgColor: 'bg-blue-100' },
];

export default function HealthVisualization({ feedbackData, onViewDetails }) {
  const [selectedMetric, setSelectedMetric] = useState('energy_level');
  const [timeRange, setTimeRange] = useState(7); // days

  // Prepare chart data
  const chartData = React.useMemo(() => {
    if (!feedbackData || feedbackData.length === 0) return [];

    const endDate = new Date();
    const startDate = subDays(endDate, timeRange);
    
    const filteredData = feedbackData
      .filter(feedback => new Date(feedback.feedback_date) >= startDate)
      .sort((a, b) => new Date(a.feedback_date) - new Date(b.feedback_date));

    return filteredData.map(feedback => ({
      date: format(new Date(feedback.feedback_date), 'MMM d'),
      energy_level: feedback.energy_level,
      stress_level: 10 - feedback.stress_level, // Invert stress for better visualization (higher value means less stress)
      digestion_quality: feedback.digestion_quality,
      sleep_quality: feedback.sleep_quality,
    }));
  }, [feedbackData, timeRange]);

  // Get current metric info
  const currentMetric = healthMetrics.find(m => m.key === selectedMetric);
  
  // Calculate trends
  const getMetricTrend = (metricKey) => {
    if (chartData.length < 2) return { trend: 'stable', change: 0 };
    
    // Calculate average of the last 3 data points
    const recentAvg = chartData.slice(-3).reduce((sum, item) => sum + (item[metricKey] || 0), 0) / Math.min(3, chartData.length);
    // Calculate average of the first 3 data points in the visible range
    const olderAvg = chartData.slice(0, 3).reduce((sum, item) => sum + (item[metricKey] || 0), 0) / Math.min(3, chartData.length);
    
    if (olderAvg === 0) return { trend: 'stable', change: 0 }; // Avoid division by zero

    const change = ((recentAvg - olderAvg) / olderAvg) * 100;
    const trend = change > 5 ? 'improving' : change < -5 ? 'declining' : 'stable';
    
    return { trend, change: Math.abs(change) };
  };

  const currentTrend = getMetricTrend(selectedMetric);

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl border-0" 
          style={{backgroundColor: 'var(--background-warm-white)', boxShadow: 'var(--card-shadow)'}}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold flex items-center gap-2" 
                     style={{color: 'var(--text-rich-brown)'}}>
            <TrendingUp className="w-6 h-6" style={{color: 'var(--primary-sage)'}} />
            Health Trends
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button 
              variant={timeRange === 7 ? "default" : "outline"} 
              size="sm" 
              onClick={() => setTimeRange(7)}
              className="text-xs h-8"
              style={timeRange === 7 ? {backgroundColor: 'var(--primary-sage)', color: 'white'} : {}}
            >
              7 Days
            </Button>
            <Button 
              variant={timeRange === 30 ? "default" : "outline"} 
              size="sm" 
              onClick={() => setTimeRange(30)}
              className="text-xs h-8"
              style={timeRange === 30 ? {backgroundColor: 'var(--primary-sage)', color: 'white'} : {}}
            >
              30 Days
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6 p-6">
        {/* Metric Selection */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {healthMetrics.map((metric) => {
            const MetricIcon = metric.icon;
            const isSelected = selectedMetric === metric.key;
            const trend = getMetricTrend(metric.key);
            
            return (
              <button
                key={metric.key}
                onClick={() => setSelectedMetric(metric.key)}
                className={`p-3 rounded-xl text-left transition-all duration-300 border-2 ${
                  isSelected ? 'border-opacity-60' : 'border-opacity-20 hover:border-opacity-40'
                }`}
                style={{
                  backgroundColor: isSelected ? 'var(--background-cream)' : 'transparent',
                  borderColor: metric.color,
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className={`p-1.5 rounded-lg ${metric.bgColor}`}>
                    <MetricIcon className="w-4 h-4" style={{color: metric.color}} />
                  </div>
                  <span className="text-sm font-medium" style={{color: 'var(--text-rich-brown)'}}>
                    {metric.name}
                  </span>
                </div>
                
                {chartData.length > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold" style={{color: 'var(--text-rich-brown)'}}>
                      {chartData[chartData.length - 1]?.[metric.key]?.toFixed(1) || 'N/A'}
                    </span>
                    <Badge className={`text-xs px-2 py-1 ${
                      trend.trend === 'improving' ? 'bg-green-100 text-green-800' :
                      trend.trend === 'declining' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {trend.trend === 'improving' ? '↗' : trend.trend === 'declining' ? '↘' : '→'}
                    </Badge>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Chart */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold" style={{color: 'var(--text-rich-brown)'}}>
              {currentMetric?.name} Trend
            </h4>
            {currentTrend.change > 0 && (
              <Badge className={`px-3 py-1 ${
                currentTrend.trend === 'improving' ? 'bg-green-100 text-green-800' :
                currentTrend.trend === 'declining' ? 'bg-red-100 text-red-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {currentTrend.change.toFixed(1)}% {currentTrend.trend}
              </Badge>
            )}
          </div>

          {chartData.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <Activity className="w-12 h-12 mx-auto opacity-30" style={{color: 'var(--primary-sage)'}} />
              <p className="text-sm" style={{color: 'var(--text-medium-brown)'}}>
                No health data available. Start logging your daily feedback to see trends.
              </p>
              <Button 
                size="sm" 
                style={{backgroundColor: 'var(--primary-sage)', color: 'white'}}
                onClick={() => onViewDetails('feedback')}
              >
                Log Today's Health
              </Button>
            </div>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <XAxis 
                    dataKey="date" 
                    axisLine={false}
                    tickLine={false}
                    tick={{fontSize: 12, fill: 'var(--text-medium-brown)'}}
                  />
                  <YAxis 
                    domain={[0, 10]}
                    axisLine={false}
                    tickLine={false}
                    tick={{fontSize: 12, fill: 'var(--text-medium-brown)'}}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'var(--background-warm-white)',
                      border: `1px solid ${currentMetric?.color}20`,
                      borderRadius: '12px',
                      fontSize: '14px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey={selectedMetric}
                    stroke={currentMetric?.color}
                    strokeWidth={3}
                    dot={{fill: currentMetric?.color, strokeWidth: 2, r: 5}}
                    activeDot={{r: 7, stroke: currentMetric?.color, strokeWidth: 2}}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
