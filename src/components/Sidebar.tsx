import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  ThermometerIcon,
  WindIcon,
  WavesIcon,
  CloudIcon,
  SettingsIcon,
  SearchIcon } from
'lucide-react';
export function Sidebar() {
  const navItems = [
  {
    path: '/temperature',
    label: 'Temperature',
    icon: ThermometerIcon
  },
  {
    path: '/pollution',
    label: 'Pollution',
    icon: WindIcon
  },
  {
    path: '/flood',
    label: 'Flood',
    icon: WavesIcon
  },
  {
    path: '/cyclone',
    label: 'Cyclone',
    icon: CloudIcon
  }];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6">
        <h1 className="text-xl font-bold text-gray-900">Green World</h1>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) =>
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
          `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-green-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`
          }>
          
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        )}
      </nav>

      <div className="p-3 space-y-1 border-t border-gray-200">
        <button className="flex items-center gap-3 px-4 py-3 w-full text-left text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
          <SettingsIcon className="w-5 h-5" />
          <span className="font-medium">Settings</span>
        </button>
        <button className="flex items-center gap-3 px-4 py-3 w-full text-left text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
          <SearchIcon className="w-5 h-5" />
          <span className="font-medium">Search</span>
        </button>
      </div>
    </aside>);

}