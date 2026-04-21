import React from 'react';
import { SunIcon, MoonIcon, MenuIcon } from 'lucide-react';
interface HeaderProps {
  isDarkMode: boolean;
  setIsDarkMode: (value: boolean) => void;
}
export function Header({ isDarkMode, setIsDarkMode }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button className="lg:hidden">
          <MenuIcon className="w-6 h-6 text-gray-600" />
        </button>
        <h2 className="text-xl font-semibold text-gray-900">
          Environmental And Disaster Monitoring System
        </h2>
      </div>
      <button
        onClick={() => setIsDarkMode(!isDarkMode)}
        className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
        
        {isDarkMode ?
        <SunIcon className="w-5 h-5 text-gray-600" /> :

        <MoonIcon className="w-5 h-5 text-gray-600" />
        }
      </button>
    </header>);

}