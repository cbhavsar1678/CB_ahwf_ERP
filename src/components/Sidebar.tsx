/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Droplets, 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  Settings, 
  Wrench, 
  DollarSign, 
  TrendingUp, 
  LifeBuoy, 
  Megaphone, 
  Sliders,
  Cpu,
  Menu,
  X,
  Palette
} from 'lucide-react';

interface SidebarProps {
  currentModule: string;
  setCurrentModule: (mod: string) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  sidebarBg: 'navy' | 'blue' | 'dark' | 'glass';
  setSidebarBg: (bg: 'navy' | 'blue' | 'dark' | 'glass') => void;
}

export default function Sidebar({
  currentModule,
  setCurrentModule,
  mobileMenuOpen,
  setMobileMenuOpen,
  sidebarBg = 'navy',
  setSidebarBg
}: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'crm', name: 'CRM & Pipeline', icon: Users },
    { id: 'operations', name: 'Field Operations', icon: Wrench },
    { id: 'resources', name: 'Resources & Stock', icon: Sliders },
    { id: 'finance', name: 'Finance & Invoices', icon: DollarSign },
    { id: 'reports', name: 'Reports & Analytics', icon: TrendingUp },
    { id: 'support', name: 'Support & Tickets', icon: LifeBuoy },
    { id: 'marketing', name: 'Campaigns & SMS', icon: Megaphone },
    { id: 'settings', name: 'RBAC & Print layouts', icon: Settings },
    { id: 'sysadmin', name: 'System Admin taxonomies', icon: Briefcase },
    { id: 'blueprints', name: 'Laravel Architect Blueprint', icon: Cpu, accent: true }
  ];

  const handleNav = (id: string) => {
    setCurrentModule(id);
    setMobileMenuOpen(false);
  };

  // Theme-specific styling mappings
  const bgStyles = {
    navy: {
      aside: 'bg-[#041226] text-white border-r border-[#082142]',
      navText: 'text-brand-navy-200 hover:text-white hover:bg-[#082142]',
      headerBorder: 'border-b border-[#082142]',
      footerBorder: 'border-t border-[#082142]',
      logoText: 'text-white',
      accentText: 'text-brand-navy-400',
      activeItem: 'bg-brand-navy-500/20 text-brand-navy-100 border border-brand-navy-500/30'
    },
    blue: {
      aside: 'bg-[#0151aa] text-white border-r border-[#004da1]',
      navText: 'text-blue-100 hover:text-white hover:bg-white/10',
      headerBorder: 'border-b border-white/10',
      footerBorder: 'border-t border-white/10',
      logoText: 'text-white',
      accentText: 'text-blue-200',
      activeItem: 'bg-white/20 text-white border border-white/30'
    },
    dark: {
      aside: 'bg-[#004da1] text-white border-r border-[#041226]',
      navText: 'text-blue-100 hover:text-white hover:bg-white/10',
      headerBorder: 'border-b border-white/10',
      footerBorder: 'border-t border-white/10',
      logoText: 'text-white',
      accentText: 'text-blue-200',
      activeItem: 'bg-white/20 text-white border border-white/30'
    },
    glass: {
      aside: 'bg-white text-slate-800 border-r border-slate-200',
      navText: 'text-slate-600 hover:text-slate-900 hover:bg-slate-50',
      headerBorder: 'border-b border-slate-100',
      footerBorder: 'border-t border-slate-100',
      logoText: 'text-slate-900',
      accentText: 'text-slate-400',
      activeItem: 'bg-brand-navy-50 text-brand-navy-600 border border-brand-navy-100 font-bold'
    }
  };

  const currentStyle = bgStyles[sidebarBg] || bgStyles.navy;

  const bgOptions: { id: 'navy' | 'blue' | 'dark' | 'glass'; color: string; label: string }[] = [
    { id: 'navy', color: 'bg-[#041226]', label: 'Aussie Navy' },
    { id: 'blue', color: 'bg-[#0151aa]', label: 'AHWF Blue' },
    { id: 'dark', color: 'bg-[#004da1]', label: 'Ocean Dark' },
    { id: 'glass', color: 'bg-white border border-slate-300', label: 'Clean Light' }
  ];

  return (
    <>
      {/* DESKTOP SIDEBAR (Visible md and up) */}
      <aside className={`hidden md:flex flex-col w-64 shrink-0 h-screen sticky top-0 font-sans transition-colors duration-300 ${currentStyle.aside}`}>
        {/* Brand Header */}
        <div className={`p-6 flex items-center space-x-2.5 ${currentStyle.headerBorder}`}>
          <div className="bg-[#0151aa]/20 p-1.5 rounded-lg text-[#6cc0f3]">
            <Droplets className="h-5 w-5 animate-pulse text-[#6cc0f3]" />
          </div>
          <div>
            <h1 className={`text-sm font-black tracking-wider uppercase font-sans ${currentStyle.logoText}`}>
              AHWF <span className="text-brand-gold-500">CRM</span>
            </h1>
            <span className={`text-[10px] font-semibold block mt-0.5 ${currentStyle.accentText}`}>
              Aussie Home Water
            </span>
          </div>
        </div>

        {/* Menu Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1 text-xs">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl transition font-medium ${
                  isActive
                    ? item.accent 
                      ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      : currentStyle.activeItem
                    : currentStyle.navText
                }`}
              >
                <Icon className={`h-4.5 w-4.5 ${isActive ? 'scale-110' : ''}`} />
                <span className="truncate">{item.name}</span>
                {item.accent && (
                  <span className="ml-auto bg-rose-500/20 text-rose-400 font-mono font-bold text-[9px] px-1.5 py-0.5 rounded-full">
                    PHP
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar background selection row */}
        <div className={`p-4 ${currentStyle.footerBorder}`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-[9px] uppercase tracking-wider font-bold font-mono flex items-center space-x-1 ${currentStyle.accentText}`}>
              <Palette className="h-3 w-3" />
              <span>Sidebar Style</span>
            </span>
            <span className="text-[9px] font-mono capitalize">{sidebarBg}</span>
          </div>
          <div className="flex items-center space-x-2 bg-black/10 p-1.5 rounded-xl">
            {bgOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSidebarBg(opt.id)}
                title={opt.label}
                className={`h-5 w-5 rounded-full cursor-pointer transition-all duration-200 transform hover:scale-110 active:scale-95 ${opt.color} ${
                  sidebarBg === opt.id ? 'ring-2 ring-brand-gold-400 ring-offset-1' : 'opacity-80'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Footer info */}
        <div className={`p-4 border-t text-[10px] font-mono flex items-center justify-between ${currentStyle.footerBorder}`}>
          <span className={currentStyle.accentText}>UTC Active</span>
          <span className="bg-[#0151aa] text-white px-2 py-0.5 rounded font-bold text-[9px]">AHWF v4.5</span>
        </div>
      </aside>

      {/* MOBILE SLIDE-OUT DRAWER OVERLAY */}
      {mobileMenuOpen && (
        <div 
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-slate-950/60 z-40 md:hidden backdrop-blur-xs transition"
        />
      )}

      {/* MOBILE SIDEBAR PANEL */}
      <aside className={`fixed inset-y-0 left-0 w-64 z-50 transform md:hidden transition-transform duration-300 ease-in-out ${
        mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      } flex flex-col h-screen font-sans ${currentStyle.aside}`}>
        {/* Brand Header */}
        <div className={`p-6 flex items-center justify-between ${currentStyle.headerBorder}`}>
          <div className="flex items-center space-x-2">
            <div className="bg-[#0151aa]/20 p-1.5 rounded-lg text-[#6cc0f3]">
              <Droplets className="h-5 w-5 animate-pulse text-[#6cc0f3]" />
            </div>
            <div>
              <h1 className={`text-sm font-black tracking-wider uppercase ${currentStyle.logoText}`}>
                AHWF <span className="text-brand-gold-500">CRM</span>
              </h1>
              <span className={`text-[10px] font-semibold block mt-0.5 ${currentStyle.accentText}`}>
                Aussie Home Water
              </span>
            </div>
          </div>
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="p-1 text-slate-400 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation items */}
        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1.5 text-xs">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl transition font-medium ${
                  isActive
                    ? item.accent 
                      ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20 font-bold'
                      : currentStyle.activeItem
                    : currentStyle.navText
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.name}</span>
                {item.accent && (
                  <span className="ml-auto bg-rose-500/20 text-rose-400 font-mono font-bold text-[9px] px-1.5 py-0.5 rounded-full">
                    PHP
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar background selection row */}
        <div className={`p-4 ${currentStyle.footerBorder}`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-[9px] uppercase tracking-wider font-bold font-mono ${currentStyle.accentText}`}>
              Background Style
            </span>
          </div>
          <div className="flex items-center space-x-2 bg-black/10 p-1.5 rounded-xl">
            {bgOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSidebarBg(opt.id)}
                className={`h-5 w-5 rounded-full cursor-pointer transition-all duration-200 ${opt.color} ${
                  sidebarBg === opt.id ? 'ring-2 ring-brand-gold-400 ring-offset-1' : 'opacity-80'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Footer info */}
        <div className={`p-4 border-t text-[10px] font-mono ${currentStyle.footerBorder}`}>
          <span className={currentStyle.accentText}>Aussie Home Water Filtration</span>
        </div>
      </aside>
    </>
  );
}
