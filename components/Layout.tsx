import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Shield, Activity, Eye, FileText, Settings, Play, Database, AlertTriangle, Menu, X } from 'lucide-react';

const SidebarItem = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-200 group border-l-2 ${
          isActive
            ? 'bg-cyan/10 text-cyan border-cyan shadow-[0_0_10px_rgba(57,255,20,0.1)]'
            : 'border-transparent text-gray-500 hover:text-white hover:bg-white/5'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <Icon size={20} className={isActive ? "animate-pulse" : ""} />
          <span className="font-medium tracking-wide uppercase text-xs md:text-sm font-mono">{label}</span>
        </>
      )}
    </NavLink>
  );
};

export const Layout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  // Hide layout for landing page
  if (location.pathname === '/') {
    return <Outlet />;
  }

  return (
    <div className="flex h-screen w-screen bg-navy overflow-hidden text-offwhite font-sans selection:bg-cyan selection:text-black">
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-navy/90 backdrop-blur-sm lg:hidden" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-navyval border-r border-white/10 transform transition-transform duration-300 lg:relative lg:translate-x-0 ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo Area */}
          <div className="p-6 border-b border-white/10 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan to-transparent opacity-50"></div>
            <div className="flex items-center gap-2 text-cyan mb-1 relative z-10">
              <Shield className="w-8 h-8" />
              <span className="text-xl font-bold tracking-widest font-mono text-glow">SATYA-NETRA</span>
            </div>
            <div className="text-[10px] text-gray-500 uppercase tracking-[0.2em] pl-10">TruthGuard AI</div>
          </div>

          {/* Nav Items */}
          <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto">
            <SidebarItem to="/dashboard" icon={Activity} label="Dashboard" />
            <SidebarItem to="/live" icon={Eye} label="Live Scan" />
            <SidebarItem to="/analysis" icon={FileText} label="Analysis" />
            <SidebarItem to="/simulation" icon={Play} label="Simulation" />
            <SidebarItem to="/history" icon={Database} label="History" />
            <SidebarItem to="/settings" icon={Settings} label="System" />
          </nav>

          {/* Footer Status */}
          <div className="p-4 border-t border-white/10 bg-black/40">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-amber animate-pulse shadow-[0_0_8px_#FFD700]"></div>
              <span className="text-xs text-amber font-mono tracking-wider">BACKEND OFFLINE</span>
            </div>
            <div className="text-[10px] text-gray-600 font-mono">
              v2.1.0-DEMO // BUILD_992
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative bg-navy">
        {/* Header */}
        <header className="h-16 border-b border-white/10 bg-navyval/80 backdrop-blur-md flex items-center justify-between px-6 shrink-0 relative">
          <button className="lg:hidden text-cyan" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
          
          <div className="hidden md:flex items-center gap-4">
             <div className="flex items-center gap-2 px-3 py-1 rounded bg-amber/5 border border-amber/20 text-amber text-xs font-bold uppercase tracking-wider font-mono">
               <AlertTriangle size={14} />
               Demo Mode Active
             </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Operator</div>
              <div className="text-sm font-bold text-cyan font-mono tracking-wider text-glow">COMMANDER_01</div>
            </div>
            <div className="w-10 h-10 rounded-sm bg-cyan/10 border border-cyan/50 flex items-center justify-center text-cyan font-bold font-mono relative overflow-hidden">
              <div className="absolute inset-0 bg-cyan/10 animate-pulse"></div>
              <span className="relative z-10">C1</span>
            </div>
          </div>
        </header>

        {/* Page Content Scrollable Area */}
        <div className="flex-1 overflow-auto p-4 md:p-6 lg:p-8 relative">
           {/* Background Grid Decoration */}
           <div className="absolute inset-0 pointer-events-none opacity-[0.05]" 
                style={{ backgroundImage: 'linear-gradient(#39FF14 1px, transparent 1px), linear-gradient(90deg, #39FF14 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
           </div>
           
           <Outlet />
        </div>
      </main>
    </div>
  );
};