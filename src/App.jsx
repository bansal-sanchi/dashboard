import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  RefreshCw, 
  Users, 
  Target, 
  FileText, 
  Zap, 
  Settings, 
  Search, 
  Bell, 
  User,
  MoreVertical,
  ChevronDown,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Download,
  Calendar,
  ExternalLink,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  Clock,
  Globe,
  UserCheck,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  Line
} from 'recharts';

// --- Shared Components ---

const Badge = ({ status }) => {
  const styles = {
    'At Risk': 'bg-red-500 text-white',
    'At Track': 'bg-green-500 text-white',
    'On Track': 'bg-green-500 text-white',
    'Active': 'bg-green-500 text-white',
    'Partner': 'bg-red-500 text-white',
    'Inactive': 'bg-slate-400 text-white',
    'Success': 'bg-green-500 text-white',
    'Achieve': 'bg-green-500 text-white',
    'Partnered': 'bg-blue-500 text-white',
    'Pending': 'bg-amber-500 text-white',
    'Paid': 'bg-green-500 text-white',
  };
  
  
  return (
    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${styles[status] || 'bg-slate-100 text-slate-600'}`}>
      {status}
    </span>
  );
};

const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all duration-200 rounded-lg mb-1 ${
      active 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`}
  >
    <Icon size={18} />
    <span>{label}</span>
  </button>
);

const FilterDropdown = ({ label, options, icon: Icon }) => (
  <div className="flex flex-col gap-1.5 flex-1 min-w-[120px]">
    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-1.5 whitespace-nowrap">
      {Icon && <Icon size={12} />}
      {label}
    </label>
    <div className="relative group">
      <select className="appearance-none w-full bg-slate-50 border border-slate-100 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all cursor-pointer">
        {options.map((opt, i) => <option key={i}>{opt}</option>)}
      </select>
      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none group-hover:text-blue-500 transition-colors" />
    </div>
  </div>
);

// --- Page Views ---

const OverviewView = ({ leadData, renewalTrend }) => (
  <div className="space-y-6 animate-in fade-in duration-500 w-full">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard title="Total Clients" value="124" color="text-slate-900" icon={Users} />
      <StatCard title="Renewals Due" value="16" color="text-red-600" icon={RefreshCw} />
      <StatCard title="Open Leads" value="25" color="text-green-600" icon={Target} />
      <StatCard title="Accruals" value="$320K" color="text-slate-900" icon={FileText} />
    </div>

    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      <div className="xl:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <h4 className="text-lg font-extrabold text-slate-900 mb-6">Leads Pipeline</h4>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={leadData} barSize={32}>
              <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#F1F5F9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 10}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 10}} />
              <Tooltip cursor={{fill: '#F8FAFC', radius: 8}} contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)'}} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="xl:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <h4 className="text-lg font-extrabold text-slate-900 mb-6">Renewal Trend</h4>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={renewalTrend}>
              <defs>
                <linearGradient id="colorBlue" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15}/><stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#F1F5F9" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 10}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 10}} />
              <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)'}} />
              <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fill="url(#colorBlue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>

    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
      <h4 className="text-md font-bold text-slate-800 mb-4 flex items-center gap-2"><Zap size={18} className="text-yellow-500" /> Key Insights</h4>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100"><div className="w-1.5 h-1.5 rounded-full bg-slate-900"></div><p className="text-slate-700 text-sm font-medium">5 high-risk renewals</p></div>
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100"><div className="w-1.5 h-1.5 rounded-full bg-slate-900"></div><p className="text-slate-700 text-sm font-medium">60% of leads from partners</p></div>
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100"><div className="w-1.5 h-1.5 rounded-full bg-slate-900"></div><p className="text-slate-700 text-sm font-medium">Kenya fastest growing market</p></div>
      </div>
    </div>
  </div>
);

const RenewalsView = () => (
  <div className="space-y-6 animate-in fade-in duration-500 w-full">
    <div className="flex justify-between items-center mb-2">
       <div className="flex gap-3">
          <select className="bg-blue-600 text-white px-3 py-2 rounded-lg text-xs font-bold border-none outline-none shadow-md shadow-blue-200">
            <option>Status: At Risk</option>
            <option>Status: On Track</option>
          </select>
          <select className="bg-white border border-slate-200 px-3 py-2 rounded-lg text-xs font-bold text-slate-600 outline-none">
            <option>Date: This Month</option>
            <option>Date: Last Quarter</option>
          </select>
       </div>
       <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
          <input type="text" placeholder="Search" className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none w-48 md:w-64" />
       </div>
    </div>

    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Client Name</th>
            <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Renewal Date</th>
            <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Revenue</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {[
            { name: "Health Solutions Ltd", date: "30 Nov 2022", status: "At Risk", rev: "$50,000" },
            { name: "MediCare Inc.", date: "30 Nov 2022", status: "At Track", rev: "$35,000" },
            { name: "Kenya Diagnostics", date: "20 Nov 2022", status: "At Risk", rev: "$85,000" },
            { name: "WellCare Group", date: "20 Nov 2022", status: "At Track", rev: "$75,000" },
          ].map((row, i) => (
            <tr key={i} className="hover:bg-slate-50 transition-colors">
              <td className="px-6 py-4 text-sm font-bold text-slate-900">{row.name}</td>
              <td className="px-6 py-4 text-sm text-slate-500 font-medium">{row.date}</td>
              <td className="px-6 py-4"><Badge status={row.status} /></td>
              <td className="px-6 py-4 text-sm font-bold text-slate-900">{row.rev}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const LeadsView = () => (
  <div className="space-y-6 animate-in fade-in duration-500 w-full">
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <h4 className="text-md font-bold">Leads Page</h4>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
          <input type="text" placeholder="Search" className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none" />
        </div>
      </div>
      <table className="w-full text-left">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Client Name</th>
            <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Product</th>
            <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {[
            { name: "Health Solutions Ltd", prod: "Kenya", status: "Achieve" },
            { name: "MediCare Inc.", prod: "South Africa", status: "Partner" },
            { name: "Global Health Co.", prod: "India", status: "Partnered" },
            { name: "MedTech Solutions", prod: "Nigeria - Direct", status: "Pending" },
          ].map((row, i) => (
            <tr key={i} className="hover:bg-slate-50 transition-colors">
              <td className="px-6 py-4 text-sm font-bold text-slate-900">{row.name}</td>
              <td className="px-6 py-4 text-sm text-slate-500 font-medium">{row.prod}</td>
              <td className="px-6 py-4"><Badge status={row.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const ClientsView = () => (
  <div className="space-y-6 animate-in fade-in duration-500 w-full">
    <div className="flex gap-3 mb-2">
      <select className="bg-white border border-slate-200 px-3 py-2 rounded-lg text-xs font-bold text-slate-600 outline-none">
        <option>Country: All</option>
      </select>
      <select className="bg-white border border-slate-200 px-3 py-2 rounded-lg text-xs font-bold text-slate-600 outline-none">
        <option>Product: All</option>
      </select>
       <div className="relative ml-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
          <input type="text" placeholder="Search" className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none w-48 md:w-64" />
       </div>
    </div>
    
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Client Name</th>
            <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Country</th>
            <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Product</th>
            <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {[
            { name: "Health Solutions Ltd", country: "Kenya", prod: "Diagnostics", status: "Active" },
            { name: "MediCare Inc.", country: "South Africa", prod: "Software", status: "Partner" },
            { name: "CityHealth Pvt", country: "India", prod: "Telemedicine", status: "Active" },
            { name: "WellCare Group", country: "Kenya", prod: "Uplink", status: "Active" },
          ].map((row, i) => (
            <tr key={i} className="hover:bg-slate-50 transition-colors">
              <td className="px-6 py-4 text-sm font-bold text-slate-900">{row.name}</td>
              <td className="px-6 py-4 text-sm text-slate-500 font-medium">{row.country}</td>
              <td className="px-6 py-4 text-sm text-slate-500 font-medium">{row.prod}</td>
              <td className="px-6 py-4"><Badge status={row.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const AccrualsView = () => (
  <div className="space-y-6 animate-in fade-in duration-500 w-full">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
       <div className="bg-blue-600 p-5 rounded-2xl text-white shadow-lg shadow-blue-200 flex flex-col justify-between">
          <p className="text-blue-100 text-[10px] font-bold uppercase tracking-widest mb-2">Total Screenings</p>
          <div className="flex items-baseline gap-2">
             <h3 className="text-2xl font-black">182,500</h3>
             <span className="text-blue-200 text-[10px] font-bold flex items-center gap-0.5"><ArrowUpRight size={12}/> 183</span>
          </div>
       </div>
       <div className="bg-slate-100 p-5 rounded-2xl text-slate-900 flex flex-col justify-between border border-slate-200">
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-2">TB Clients</p>
          <div className="flex items-baseline gap-2">
             <h3 className="text-2xl font-black text-slate-800">2,150</h3>
             <span className="text-slate-400 text-[10px] font-bold flex items-center gap-0.5"><TrendingUp size={12}/> Related</span>
          </div>
       </div>
    </div>

    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-md font-bold text-slate-900">Screenings by Country</h4>
        <select className="bg-slate-50 border border-slate-100 px-2 py-1 rounded-lg text-[10px] font-bold text-slate-500 outline-none">
          <option>Pillars View</option>
        </select>
      </div>
      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={[{name: 'Sun', v: 45}, {name: 'Mon', v: 22}, {name: 'Tue', v: 38}, {name: 'Wed', v: 18}, {name: 'Thu', v: 31}]} barSize={32}>
            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#F1F5F9" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 10}} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 10}} />
            <Bar dataKey="v" fill="#3b82f6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

const AIImpactView = () => (
  <div className="space-y-6 animate-in fade-in duration-500 w-full">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
       <div className="bg-white p-8 rounded-[2rem] border-2 border-slate-100 flex flex-col items-center justify-center text-center space-y-3 shadow-xl shadow-slate-200/50">
          <div className="p-3 bg-blue-50 rounded-2xl mb-1">
             <Zap size={36} className="text-blue-600 fill-current" />
          </div>
          <p className="text-slate-500 font-bold uppercase tracking-[0.1em] text-xs">Total Screenings</p>
          <h2 className="text-5xl font-black text-slate-900 tracking-tighter">182,500</h2>
          <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-black flex items-center gap-1 uppercase">
             <ArrowUpRight size={12}/> 12.5% vs Last Year
          </div>
       </div>
       <div className="bg-slate-900 p-8 rounded-[2rem] flex flex-col items-center justify-center text-center space-y-3 shadow-xl shadow-blue-900/20 border-2 border-slate-800">
          <div className="p-3 bg-green-500/10 rounded-2xl mb-1">
             <Users size={36} className="text-green-400" />
          </div>
          <p className="text-slate-400 font-bold uppercase tracking-[0.1em] text-xs">TB Cases Detected</p>
          <h2 className="text-5xl font-black text-white tracking-tighter">2,150</h2>
          <div className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-[10px] font-black flex items-center gap-1 uppercase">
             <CheckCircle2 size={12}/> High Precision
          </div>
       </div>
    </div>
  </div>
);

const StatCard = ({ title, value, color, icon: Icon }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all w-full">
    <div className="flex justify-between items-center mb-3">
      <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">{title}</p>
      <div className="p-1.5 bg-slate-50 rounded-lg"><Icon size={16} className="text-slate-400" /></div>
    </div>
    <h3 className={`text-2xl font-black tracking-tighter ${color}`}>{value}</h3>
  </div>
);


export default function App() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isFullscreen, setIsFullscreen] = useState(false);
  const portalRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      portalRef.current.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const leadData = [
    { name: 'New', value: 12 }, { name: 'Qualified', value: 32 }, { name: 'Proposal', value: 18 },
    { name: 'Closed', value: 10 }, { name: 'March', value: 20 }
  ];

  const renewalTrend = [
    { month: 'Jan', value: 10 }, { month: 'Feb', value: 18 }, { month: 'Mar', value: 12 },
    { month: 'Apr', value: 24 }, { month: 'May', value: 19 }, { month: 'Jun', value: 28 }
  ];

  const renderContent = () => {
    switch(activeTab) {
      case 'Overview': return <OverviewView leadData={leadData} renewalTrend={renewalTrend} />;
      case 'Renewals': return <RenewalsView />;
      case 'Leads': return <LeadsView />;
      case 'Clients': return <ClientsView />;
      case 'Accruals': return <AccrualsView />;
      case 'AI Impact': return <AIImpactView />;
      default: return <OverviewView leadData={leadData} renewalTrend={renewalTrend} />;
    }
  };

  return (
    <div 
      ref={portalRef}
      className="flex h-screen w-full bg-[#F8FAFC] overflow-hidden font-sans text-slate-900"
    >
      {/* Sidebar - Fixed width */}
      <aside className="w-64 bg-slate-950 flex flex-col shrink-0 border-r border-slate-800">
        <div className="p-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30">
            <Zap className="text-white fill-current" size={22} />
          </div>
          <h1 className="text-white text-2xl font-black tracking-tighter">SOFTR</h1>
        </div>

        <nav className="flex-1 px-4 mt-2">
          <SidebarItem icon={LayoutDashboard} label="Overview" active={activeTab === 'Overview'} onClick={() => setActiveTab('Overview')} />
          <SidebarItem icon={RefreshCw} label="Renewals" active={activeTab === 'Renewals'} onClick={() => setActiveTab('Renewals')} />
          <SidebarItem icon={Target} label="Leads" active={activeTab === 'Leads'} onClick={() => setActiveTab('Leads')} />
          <SidebarItem icon={Users} label="Clients" active={activeTab === 'Clients'} onClick={() => setActiveTab('Clients')} />
          <SidebarItem icon={FileText} label="Accruals" active={activeTab === 'Accruals'} onClick={() => setActiveTab('Accruals')} />
          <div className="mt-8 mb-2 px-4"><p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Reports</p></div>
          <SidebarItem icon={Zap} label="AI Impact" active={activeTab === 'AI Impact'} onClick={() => setActiveTab('AI Impact')} />
        </nav>

        <div className="p-6">
          <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white">JD</div>
            <div className="flex-1 overflow-hidden">
              <p className="text-xs font-bold text-white truncate">John Doe</p>
              <p className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Admin</p>
            </div>
            <Settings size={14} className="text-slate-500" />
          </div>
        </div>
      </aside>

      {/* Main Content - Flex-1 ensuring it fills all remaining landscape space */}
      <main className="flex-1 flex flex-col overflow-hidden min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 z-10">
          <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">{activeTab} Dashboard</h2>
          <div className="flex items-center gap-5">
            <div className="hidden lg:flex items-center gap-2 text-slate-500 text-xs font-medium mr-2">
              <Calendar size={14} className="text-blue-500" />
              {currentTime.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
            </div>
            
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input type="text" placeholder="Global search..." className="pl-11 pr-5 py-2 bg-slate-50 border border-slate-100 rounded-xl text-xs outline-none w-64 lg:w-80 focus:ring-2 focus:ring-blue-500/20 transition-all" />
            </div>

            <div className="flex items-center gap-1">
              <button 
                onClick={toggleFullscreen}
                className="p-2 text-slate-400 hover:text-blue-600 hover:bg-slate-50 rounded-xl transition-all"
                title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
              >
                {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
              </button>
              <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-slate-50 transition-all relative rounded-xl">
                <Bell size={18} /><span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full border border-white"></span>
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#F8FAFC]">
          
          {/* Global Filter Section - Single row for laptop view */}
          <section className="bg-white p-5 rounded-[1.5rem] border border-slate-200 shadow-sm flex items-end gap-4 animate-in fade-in slide-in-from-top-4 duration-700 w-full">
            <FilterDropdown 
              label="Country" 
              icon={Globe}
              options={["All Countries", "Kenya", "South Africa", "India", "Nigeria", "USA"]} 
            />
            <FilterDropdown 
              label="Renewal Year" 
              icon={Calendar}
              options={["All Years", "2022", "2023", "2024", "2025"]} 
            />
            <FilterDropdown 
              label="Renewal Month" 
              icon={Clock}
              options={["All Months", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]} 
            />
            <FilterDropdown 
              label="CS Owner" 
              icon={UserCheck}
              options={["All Owners", "John Doe", "Sarah Jenkins", "Michael Chen", "Emily Davis"]} 
            />
            
            <button className="mb-0.5 px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 active:scale-95 shrink-0 uppercase tracking-wider">
              Apply Filters
            </button>
          </section>

          <div className="w-full">
            {renderContent()}
          </div>


          <section className="pt-8 pb-10 border-t border-slate-200 w-full">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h4 className="text-md font-extrabold text-slate-900">Data Source Portals</h4>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">Direct access to raw data sheets</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 w-full">
              {[
                { label: "Overview Sheet", icon: LayoutDashboard, color: "hover:bg-blue-50 hover:border-blue-200", url: "#" },
                { 
                  label: "Renewals Master", icon: RefreshCw, color: "hover:bg-red-50 hover:border-red-200", 
                  url: "https://qure1-my.sharepoint.com/:x:/g/personal/parshva_kuvadia_qure_ai/IQDnFnaIB4hRRLcGPlJG9ixJAZohBhFxGGf5x1whxb5hNIs?e=jw1aTi" 
                },
                { label: "Leads Tracker", icon: Target, color: "hover:bg-indigo-50 hover:border-indigo-200", url: "#" },
                { label: "Client CRM", icon: Users, color: "hover:bg-green-50 hover:border-green-200", url: "#" },
                { label: "Financial Accruals", icon: FileText, color: "hover:bg-amber-50 hover:border-amber-200", url: "#" }
              ].map((sheet, idx) => (
                <a key={idx} href={sheet.url} target="_blank" rel="noopener noreferrer"
                  className={`group bg-white p-4 rounded-2xl border border-slate-200 shadow-sm transition-all duration-300 flex flex-col items-center text-center gap-3 ${sheet.color}`}
                >
                  <div className="p-2.5 bg-slate-50 rounded-xl group-hover:bg-white transition-colors"><FileSpreadsheet className="text-slate-400 group-hover:text-inherit" size={20} /></div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">{sheet.label}</p>
                    <div className="flex items-center justify-center gap-1 mt-1 text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                      <span>Open Link</span><ExternalLink size={8} />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}