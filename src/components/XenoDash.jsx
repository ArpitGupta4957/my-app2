import React, { useState } from 'react';
import { 
  TrendingUp, TrendingDown, Zap, Plus, Send, Users, BarChart3, 
  Target, AlertCircle, ChevronRight, MessageSquare, Mail, 
  Smartphone, Bell, DollarSign, UserPlus, Activity, 
  PlayCircle, CheckCircle, Clock, ArrowRight, Sparkles,
  ShoppingBag, RefreshCw, Edit3, Eye
} from 'lucide-react';

// Reusable gradient button component for consistent color styling
const GradientButton = ({ children, className = '', size = 'md', onClick, iconRight }) => {
  const sizes = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  };
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 font-semibold rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-sm hover:shadow-md transition ${sizes[size]} ${className}`}
    >
      {children}
      {iconRight}
    </button>
  );
};

const XenoDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Centralized performance data (percent values 0-100)
  const performanceData = [
    { day: 'Mon', whatsapp: 45, email: 35, sms: 25 },
    { day: 'Tue', whatsapp: 65, email: 55, sms: 40 },
    { day: 'Wed', whatsapp: 80, email: 65, sms: 50 },
    { day: 'Thu', whatsapp: 70, email: 55, sms: 60 },
    { day: 'Fri', whatsapp: 95, email: 75, sms: 65 },
    { day: 'Sat', whatsapp: 85, email: 70, sms: 50 },
    { day: 'Sun', whatsapp: 75, email: 60, sms: 55 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Premium Header with Gradient */}
      <header className="bg-gradient-to-r from-blue-600 via-blue-700 to-purple-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white flex items-center gap-2">
                <Sparkles className="text-yellow-300" size={28} />
                Welcome back, Arpit!
              </h1>
              <p className="text-blue-100 mt-1 text-sm">Saturday, Nov 29 • 9:24 AM</p>
            </div>
            <GradientButton size="lg" className="rounded-xl shadow-md hover:shadow-xl transform hover:scale-105">
              <Plus size={20} />
              Create Campaign
            </GradientButton>
          </div>
        </div>
        
        {/* Navigation Bar */}
        <div className="bg-white/10 backdrop-blur-sm border-t border-white/20">
          <div className="max-w-7xl mx-auto px-6">
            <nav className="flex items-center gap-10 py-3" aria-label="Primary navigation">
              {[
                { id: 'dashboard', label: 'Dashboard' },
                { id: 'campaigns', label: 'Campaigns' },
                { id: 'segments', label: 'Segments' },
                { id: 'journeys', label: 'Journeys' },
                { id: 'analytics', label: 'Analytics' }
              ].map(item => {
                const active = activeTab === item.id || (item.id === 'dashboard' && activeTab === 'overview');
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`nav-btn relative font-semibold transition-colors px-0 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 rounded-sm bg-transparent ${
                      active ? 'text-white' : 'text-blue-100 hover:text-white'
                    }`}
                    aria-current={active ? 'page' : undefined}
                    type="button"
                    style={{backgroundColor: 'transparent'}}
                  >
                    {item.label}
                    {/* underline */}
                    <span
                      className={`absolute left-0 -bottom-0.5 h-0.5 rounded-full transition-all ${
                        active ? 'w-full bg-yellow-300' : 'w-0 bg-transparent group-hover:w-full'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        
        {/* Today at a Glance - Hero Metrics */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Activity className="text-blue-600" size={28} />
            Today at a Glance
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <GlanceCard 
              icon={<DollarSign size={24} />}
              title="Revenue Impact Today"
              value="₹3,42,580"
              change="+24.5%"
              trend="up"
              subtitle="vs yesterday"
              bgGradient="from-green-500 to-emerald-600"
            />
            <GlanceCard 
              icon={<Target size={24} />}
              title="Campaigns Live"
              value="8"
              change="2 ending soon"
              trend="neutral"
              subtitle="across all channels"
              bgGradient="from-blue-500 to-blue-600"
            />
            <GlanceCard 
              icon={<Activity size={24} />}
              title="Customer Actions"
              value="12,847"
              change="+18.2%"
              trend="up"
              subtitle="clicks, opens, purchases"
              bgGradient="from-purple-500 to-purple-600"
            />
            <GlanceCard 
              icon={<UserPlus size={24} />}
              title="New Customers"
              value="487"
              change="+12.8%"
              trend="up"
              subtitle="added this week"
              bgGradient="from-orange-500 to-red-600"
            />
          </div>
        </section>

        {/* Priority Alerts - AI Powered */}
        <section className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-200 rounded-full filter blur-3xl opacity-30 -z-10"></div>
          <div className="bg-gradient-to-r from-orange-50 via-red-50 to-pink-50 border-2 border-orange-300 rounded-2xl shadow-lg p-6">
            <div className="flex items-start gap-4">
              <div className="bg-orange-500 p-3 rounded-xl shadow-md">
                <AlertCircle className="text-white" size={28} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-4">
                  <h2 className="text-xl font-bold text-gray-900">Priority Alerts</h2>
                  <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-semibold animate-pulse">Action Required</span>
                </div>
                <div className="space-y-3">
                  <AlertCard 
                    severity="high"
                    title="Customer churn spike detected in High-Value Segment"
                    description="15% increase in inactive premium customers over last 7 days"
                    action="Run retention campaign"
                    icon={<Users size={18} />}
                  />
                  <AlertCard 
                    severity="medium"
                    title="Weekend Flash Sale - Performance Drop"
                    description="Click rate down 45% vs yesterday. Budget 60% spent, low conversions."
                    action="Try A/B alternative CTA"
                    icon={<TrendingDown size={18} />}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Campaign Performance Snapshot with Channel Summary */}
        {/* Changed breakpoint from lg to md so they appear side-by-side on medium screens and above */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Chart - Takes 2 columns at md and above */}
          <div className="md:col-span-2 bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <BarChart3 className="text-blue-600" size={28} />
                  Campaign Performance (Last 7 Days)
                </h2>
                <p className="text-sm text-gray-600 mt-1">Performance across WhatsApp, Email & SMS</p>
              </div>
              <GradientButton size="md" iconRight={<ArrowRight size={16} />}>View full analytics</GradientButton>
            </div>
            
            {/* Legend */}
            <div className="flex items-center gap-6 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-purple-600"></div>
                <span className="text-sm font-medium text-gray-700">WhatsApp</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-teal-500"></div>
                <span className="text-sm font-medium text-gray-700">Email</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-orange-500"></div>
                <span className="text-sm font-medium text-gray-700">SMS</span>
              </div>
            </div>
            
            {/* Bar Chart */}
            <div className="relative h-64" aria-label="Channel performance bar chart">
              <div className="flex items-end justify-between h-full gap-4 pb-8">
                {performanceData.map(day => (
                  <div key={day.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                    <div className="flex items-end gap-1 h-3/4 w-full">
                      <div
                        className="flex-1 bg-purple-600 rounded-t"
                        style={{ height: `${day.whatsapp}%` }}
                        role="img"
                        aria-label={`WhatsApp ${day.whatsapp}% on ${day.day}`}
                      />
                      <div
                        className="flex-1 bg-teal-500 rounded-t"
                        style={{ height: `${day.email}%` }}
                        role="img"
                        aria-label={`Email ${day.email}% on ${day.day}`}
                      />
                      <div
                        className="flex-1 bg-orange-500 rounded-t"
                        style={{ height: `${day.sms}%` }}
                        role="img"
                        aria-label={`SMS ${day.sms}% on ${day.day}`}
                      />
                    </div>
                    <span className="text-xs font-medium text-gray-600">{day.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Channel Summary - Right Side - Takes 1 column */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Channel Summary</h3>
            
            <div className="space-y-5">
              {/* WhatsApp */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-purple-600"></div>
                  <span className="text-sm font-semibold text-gray-900">WhatsApp</span>
                </div>
                <div className="pl-5 space-y-1">
                  <p className="text-sm text-gray-600">CTR 8.4% · Revenue ₹1.6L</p>
                </div>
              </div>
              
              {/* Email */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-teal-500"></div>
                  <span className="text-sm font-semibold text-gray-900">Email</span>
                </div>
                <div className="pl-5 space-y-1">
                  <p className="text-sm text-gray-600">Open Rate 23.1% · Revenue ₹0.5L</p>
                </div>
              </div>
              
              {/* SMS */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                  <span className="text-sm font-semibold text-gray-900">SMS</span>
                </div>
                <div className="pl-5 space-y-1">
                  <p className="text-sm text-gray-600">Delivery 96.5% · Revenue ₹0.3L</p>
                </div>
              </div>
            </div>
            
            {/* Insight Box */}
            <div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
              <p className="text-sm text-purple-900">
                <span className="font-semibold">💡 Insight:</span> WhatsApp drives highest revenue, Email drives discovery.
              </p>
            </div>
          </div>
        </section>

        {/* Active Campaigns List */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Target className="text-blue-600" size={28} />
              Active Campaigns (8)
            </h2>
            <GradientButton size="md" iconRight={<ArrowRight size={16} />}>View All</GradientButton>
          </div>
          <div className="space-y-4">
            <CampaignDetailCard 
              name="Weekend Flash Sale"
              status="Live"
              timeLeft="6 hours left"
              channels={['whatsapp', 'sms', 'email']}
              reach="12,450"
              engagement="28.4%"
              engagementTrend="down"
              revenue="₹89,200"
            />
            <CampaignDetailCard 
              name="New Arrivals Launch"
              status="Live"
              timeLeft="2 days left"
              channels={['whatsapp', 'push']}
              reach="8,920"
              engagement="32.1%"
              engagementTrend="up"
              revenue="₹56,400"
            />
            <CampaignDetailCard 
              name="Loyalty Rewards Reminder"
              status="Live"
              timeLeft="5 days left"
              channels={['email', 'push']}
              reach="24,680"
              engagement="18.9%"
              engagementTrend="up"
              revenue="₹34,800"
            />
          </div>
        </section>

        {/* Customer Journey Funnel */}
        <section className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <ShoppingBag className="text-blue-600" size={28} />
            Customer Journey Funnel
          </h2>
          <div className="relative">
            <div className="flex items-center justify-between gap-4">
              <FunnelStage 
                stage="Awareness"
                percentage="100%"
                count="48,392"
                width="w-full"
                color="bg-blue-500"
              />
              <ChevronRight className="text-gray-400" size={24} />
              <FunnelStage 
                stage="Engagement"
                percentage="58%"
                count="28,067"
                width="w-11/12"
                color="bg-purple-500"
              />
              <ChevronRight className="text-gray-400" size={24} />
              <FunnelStage 
                stage="Purchase"
                percentage="24%"
                count="11,614"
                width="w-3/4"
                color="bg-green-500"
              />
              <ChevronRight className="text-gray-400" size={24} />
              <FunnelStage 
                stage="Repeat"
                percentage="12%"
                count="5,807"
                width="w-1/2"
                color="bg-orange-500"
              />
            </div>
            <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-900">
                <strong>💡 Insight:</strong> Your purchase conversion rate (24%) is 8% above industry average. Consider upselling to repeat customers for even better ROI.
              </p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* AI Recommendations */}
          <section className="relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-300 rounded-full filter blur-3xl opacity-30"></div>
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-300 rounded-2xl shadow-lg p-6 relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-3 rounded-xl shadow-md">
                  <Zap className="text-white" size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Recommended Actions</h2>
                  <p className="text-sm text-gray-600">AI-powered suggestions for you</p>
                </div>
              </div>
              <div className="space-y-3">
                <RecommendationCard 
                  title="Build 'Likely-to-Purchase' Segment"
                  description="AI identified 2,847 customers showing purchase intent signals"
                  impact="high"
                  action="Create Segment"
                />
                <RecommendationCard 
                  title="Weekend WhatsApp Campaign"
                  description="Best engagement time: Saturday 7:30 PM. Reach 12K customers"
                  impact="high"
                  action="Schedule Now"
                />
                <RecommendationCard 
                  title="Loyalty Offer for Churn Prevention"
                  description="Target 487 at-risk premium customers with exclusive offer"
                  impact="medium"
                  action="Launch Offer"
                />
              </div>
            </div>
          </section>

          {/* Continue Where You Left Off */}
          <section className="bg-white border-2 border-gray-200 rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-blue-600 p-3 rounded-xl shadow-md">
                <PlayCircle className="text-white" size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Continue Your Work</h2>
                <p className="text-sm text-gray-600">Pick up where you left off</p>
              </div>
            </div>
            <div className="space-y-3">
              <DraftCard 
                type="campaign"
                title="Weekend Flash Sale - WhatsApp"
                progress={80}
                timeAgo="Edited 2 hours ago"
                icon={<Edit3 size={18} />}
              />
              <DraftCard 
                type="segment"
                title="High AOV Customers (₹5K+)"
                progress={100}
                timeAgo="Saved yesterday"
                icon={<Users size={18} />}
                completed
              />
              <DraftCard 
                type="journey"
                title="New Customer Onboarding Flow"
                progress={45}
                timeAgo="Edited 3 days ago"
                icon={<RefreshCw size={18} />}
              />
            </div>
          </section>
        </div>

        {/* Quick Actions */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Zap size={24} />
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
            <QuickActionBtn icon={<Send size={20} />} label="Campaign" />
            <QuickActionBtn icon={<Users size={20} />} label="Segment" />
            <QuickActionBtn icon={<Target size={20} />} label="Loyalty" />
            <QuickActionBtn icon={<UserPlus size={20} />} label="Import" />
            <QuickActionBtn icon={<Eye size={20} />} label="Offers" />
            <QuickActionBtn icon={<RefreshCw size={20} />} label="Automation" />
          </div>
        </section>

      </div>
    </div>
  );
};

const GlanceCard = ({ icon, title, value, change, trend, subtitle, bgGradient }) => {
  const trendColor = trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-gray-600';
  
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-1">
      <div className={`bg-gradient-to-r ${bgGradient} p-4`}>
        <div className="text-white">{icon}</div>
      </div>
      <div className="p-4">
        <p className="text-sm text-gray-600 mb-1">{title}</p>
        <p className="text-3xl font-bold text-gray-900 mb-2">{value}</p>
        <div className="flex items-center gap-2">
          <span className={`${trendColor} text-sm font-semibold flex items-center gap-1`}>
            {trend === 'up' && <TrendingUp size={16} />}
            {trend === 'down' && <TrendingDown size={16} />}
            {change}
          </span>
          <span className="text-xs text-gray-500">{subtitle}</span>
        </div>
      </div>
    </div>
  );
};

const AlertCard = ({ severity, title, description, action, icon }) => {
  const severityColor = severity === 'high' ? 'border-red-500 bg-red-50' : 'border-orange-500 bg-orange-50';
  const badgeColor = severity === 'high' ? 'bg-red-500' : 'bg-orange-500';
  
  return (
    <div className={`border-2 ${severityColor} rounded-xl p-4 hover:shadow-md transition`}>
      <div className="flex items-start gap-3">
        <div className={`${badgeColor} p-2 rounded-lg text-white`}>
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
          <p className="text-sm text-gray-700 mb-3">{description}</p>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-gray-700">→ Suggested Action:</span>
            <GradientButton size="sm" className="shadow-none">{action}</GradientButton>
          </div>
        </div>
      </div>
    </div>
  );
};

const ChannelCard = ({ channel, icon, color, metrics }) => {
  const colorClasses = {
    green: 'from-green-500 to-emerald-600',
    purple: 'from-purple-500 to-purple-600',
    blue: 'from-blue-500 to-blue-600'
  };
  
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-2xl transition-all">
      <div className={`bg-gradient-to-r ${colorClasses[color]} p-4 flex items-center gap-3`}>
        <div className="text-white">{icon}</div>
        <h3 className="text-xl font-bold text-white">{channel}</h3>
      </div>
      <div className="p-4 space-y-3">
        {metrics.map((metric, idx) => (
          <div key={idx} className="flex items-center justify-between">
            <span className="text-sm text-gray-600">{metric.label}</span>
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-900">{metric.value}</span>
              {metric.trend === 'up' && <TrendingUp size={14} className="text-green-600" />}
              {metric.trend === 'down' && <TrendingDown size={14} className="text-red-600" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const FunnelStage = ({ stage, percentage, count, width, color }) => {
  return (
    <div className="flex-1 text-center">
      <div className={`${color} ${width} mx-auto rounded-lg p-4 shadow-md text-white`}>
        <p className="font-bold text-lg">{stage}</p>
        <p className="text-2xl font-bold mt-1">{percentage}</p>
        <p className="text-sm opacity-90 mt-1">{count} users</p>
      </div>
    </div>
  );
};

const RecommendationCard = ({ title, description, impact, action }) => {
  const impactColor = impact === 'high' ? 'bg-green-100 text-green-800 border-green-300' : 'bg-yellow-100 text-yellow-800 border-yellow-300';
  
  return (
    <div className="bg-white rounded-xl p-4 border-2 border-purple-200 hover:border-purple-400 hover:shadow-md transition">
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-gray-900 flex-1">{title}</h3>
        <span className={`text-xs font-semibold px-2 py-1 rounded-full border ${impactColor}`}>
          {impact.toUpperCase()}
        </span>
      </div>
      <p className="text-sm text-gray-600 mb-3">{description}</p>
      <GradientButton size="md" className="w-full justify-center">{action}</GradientButton>
    </div>
  );
};

const DraftCard = ({ type, title, progress, timeAgo, icon, completed }) => {
  return (
    <div className="border-2 border-gray-200 rounded-xl p-4 hover:border-blue-400 hover:shadow-md transition cursor-pointer">
      <div className="flex items-start gap-3 mb-3">
        <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <p className="text-xs text-gray-500 mt-1">{timeAgo}</p>
        </div>
        {completed && <CheckCircle className="text-green-500" size={20} />}
      </div>
      <div className="space-y-1">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Progress</span>
          <span className="font-semibold text-gray-900">{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-blue-600 to-purple-600 h-full rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

const QuickActionBtn = ({ icon, label }) => {
  return (
    <button className="bg-white bg-opacity-20 backdrop-blur-sm border border-white border-opacity-30 rounded-xl p-4 hover:bg-opacity-30 transition-all flex flex-col items-center gap-2 text-white hover:shadow-lg transform hover:scale-105">
      {icon}
      <span className="text-sm font-semibold">{label}</span>
    </button>
  );
};

const CampaignDetailCard = ({ name, status, timeLeft, channels, reach, engagement, engagementTrend, revenue }) => {
  const channelIcons = {
    whatsapp: { icon: <MessageSquare size={18} />, color: 'text-green-600 bg-green-100' },
    sms: { icon: <Smartphone size={18} />, color: 'text-blue-600 bg-blue-100' },
    email: { icon: <Mail size={18} />, color: 'text-purple-600 bg-purple-100' },
    push: { icon: <Bell size={18} />, color: 'text-orange-600 bg-orange-100' }
  };
  
  return (
    <div className="bg-white border-2 border-gray-200 rounded-xl p-5 hover:border-blue-400 hover:shadow-xl transition-all cursor-pointer group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-bold text-gray-900">{name}</h3>
            <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-semibold border border-green-300">
              {status}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              {channels.map((ch) => (
                <div key={ch} className={`${channelIcons[ch].color} p-2 rounded-lg`}>
                  {channelIcons[ch].icon}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-1 text-gray-500">
              <Clock size={14} />
              <span className="text-sm font-medium">{timeLeft}</span>
            </div>
          </div>
        </div>
        <ChevronRight className="text-gray-400 group-hover:text-blue-600 transition" size={24} />
      </div>
      
      <div className="grid grid-cols-3 gap-6 pt-4 border-t border-gray-100">
        <div>
          <p className="text-xs text-gray-600 mb-1 font-medium">Reach</p>
          <p className="text-xl font-bold text-gray-900">{reach}</p>
        </div>
        <div>
          <p className="text-xs text-gray-600 mb-1 font-medium">Engagement</p>
          <div className="flex items-center gap-2">
            <p className="text-xl font-bold text-gray-900">{engagement}</p>
            {engagementTrend === 'up' ? (
              <TrendingUp size={18} className="text-green-600" />
            ) : (
              <TrendingDown size={18} className="text-red-600" />
            )}
          </div>
        </div>
        <div>
          <p className="text-xs text-gray-600 mb-1 font-medium">Revenue</p>
          <p className="text-xl font-bold text-gray-900">{revenue}</p>
        </div>
      </div>
    </div>
  );
};

export default XenoDashboard;