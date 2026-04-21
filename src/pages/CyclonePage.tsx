import React from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangleIcon,
  MapPinIcon,
  PhoneIcon,
  BuildingIcon,
  WindIcon,
  CompassIcon,
  NavigationIcon,
  HeartIcon } from
'lucide-react';
const shelters = [
{
  name: 'Agrabad Government School',
  location: 'Agrabad, Chittagong',
  capacity: 1500,
  distance: '2.5 km',
  contact: '01811-000001'
},
{
  name: 'Pahartali College Cyclone Center',
  location: 'Pahartali, Chittagong',
  capacity: 2000,
  distance: '5.1 km',
  contact: '01811-000002'
},
{
  name: 'Patenga Coastal Shelter',
  location: 'Patenga, Chittagong',
  capacity: 3500,
  distance: '12.0 km',
  contact: '01811-000003'
},
{
  name: "Cox's Bazar Model High School",
  location: "Sadar, Cox's Bazar",
  capacity: 1200,
  distance: '145 km',
  contact: '01811-000004'
},
{
  name: 'Moheshkhali Island Shelter',
  location: 'Moheshkhali',
  capacity: 800,
  distance: '160 km',
  contact: '01811-000005'
},
{
  name: 'Teknaf Multipurpose Center',
  location: 'Teknaf',
  capacity: 1000,
  distance: '220 km',
  contact: '01811-000006'
}];

const cycloneScale = [
{
  category: 'Category 1',
  speed: '90-120 km/h',
  color: 'bg-yellow-400',
  border: 'border-yellow-500',
  text: 'text-yellow-900',
  active: false
},
{
  category: 'Category 2',
  speed: '120-150 km/h',
  color: 'bg-orange-500',
  border: 'border-orange-600',
  text: 'text-orange-900',
  active: true
},
{
  category: 'Category 3',
  speed: '150-180 km/h',
  color: 'bg-red-500',
  border: 'border-red-600',
  text: 'text-red-900',
  active: false
},
{
  category: 'Category 4',
  speed: '180-210 km/h',
  color: 'bg-red-700',
  border: 'border-red-800',
  text: 'text-red-100',
  active: false
},
{
  category: 'Category 5',
  speed: '210+ km/h',
  color: 'bg-purple-700',
  border: 'border-purple-800',
  text: 'text-purple-100',
  active: false
}];

export function CyclonePage() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: 0.3
      }}
      className="space-y-6">
      
      <h1 className="text-2xl font-bold text-gray-900">
        Cyclone Monitoring & Relief
      </h1>

      {/* Current Status Banner */}
      <div className="bg-orange-50 border-2 border-orange-400 rounded-lg p-5 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="bg-orange-100 p-2 rounded-full mt-1">
            <WindIcon className="w-8 h-8 text-orange-600 flex-shrink-0" />
          </div>
          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
              <h3 className="text-xl font-bold text-orange-900">
                CYCLONE WARNING: 'REMAL' APPROACHING
              </h3>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-orange-600 text-white">
                Category 2
              </span>
            </div>
            <p className="text-orange-800 font-medium mb-3">
              Severe Cyclonic Storm 'Remal' is currently over the Bay of Bengal.
              Expected landfall near Chittagong coast in approximately 48 hours.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white/60 rounded-lg p-3 border border-orange-200">
              <div>
                <span className="text-xs text-orange-700 uppercase font-bold">
                  Wind Speed
                </span>
                <div className="font-bold text-gray-900">120 km/h</div>
              </div>
              <div>
                <span className="text-xs text-orange-700 uppercase font-bold">
                  Pressure
                </span>
                <div className="font-bold text-gray-900">980 hPa</div>
              </div>
              <div>
                <span className="text-xs text-orange-700 uppercase font-bold">
                  Position
                </span>
                <div className="font-bold text-gray-900">18.5°N, 89.2°E</div>
              </div>
              <div>
                <span className="text-xs text-orange-700 uppercase font-bold">
                  Movement
                </span>
                <div className="font-bold text-gray-900">NNE at 15 km/h</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Satellite Data Section */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <CompassIcon className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">
              Satellite Tracking Data
            </h2>
          </div>

          {/* Simulated Map Area */}
          <div className="bg-blue-50 border border-blue-100 rounded-lg h-64 mb-6 relative overflow-hidden flex items-center justify-center">
            {/* Abstract map representation */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                'radial-gradient(#3b82f6 1px, transparent 1px)',
                backgroundSize: '20px 20px'
              }}>
            </div>

            {/* Coastline abstract */}
            <svg
              className="absolute right-0 top-0 h-full w-1/3 text-green-100"
              preserveAspectRatio="none"
              viewBox="0 0 100 100"
              fill="currentColor">
              
              <path d="M100,0 L100,100 L50,100 Q40,80 60,60 T30,30 Q20,10 50,0 Z" />
            </svg>

            {/* Cyclone path */}
            <svg
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="none">
              
              <path
                d="M20,80 Q40,60 70,30"
                fill="none"
                stroke="#f97316"
                strokeWidth="2"
                strokeDasharray="5,5" />
              
            </svg>

            {/* Cyclone icon */}
            <div
              className="absolute bottom-1/4 left-1/4 animate-spin"
              style={{
                animationDuration: '3s'
              }}>
              
              <WindIcon className="w-12 h-12 text-orange-500 opacity-80" />
            </div>

            {/* Landfall target */}
            <div className="absolute top-1/4 right-1/4">
              <div className="w-4 h-4 bg-red-500 rounded-full animate-ping absolute"></div>
              <div className="w-4 h-4 bg-red-600 rounded-full relative z-10"></div>
              <span className="absolute top-5 -left-8 text-xs font-bold text-gray-800 bg-white/80 px-1 rounded">
                Chittagong
              </span>
            </div>

            <div className="absolute top-2 left-2 bg-white/90 backdrop-blur text-xs font-mono p-2 rounded border border-gray-200 shadow-sm">
              LIVE SATELLITE FEED
              <br />
              LAT: 18.5°N LON: 89.2°E
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 p-3 rounded border border-gray-100">
              <div className="text-sm text-gray-500 mb-1 flex items-center gap-1">
                <NavigationIcon className="w-3 h-3" /> Direction
              </div>
              <div className="font-bold text-gray-900">North-NorthEast</div>
            </div>
            <div className="bg-gray-50 p-3 rounded border border-gray-100">
              <div className="text-sm text-gray-500 mb-1">Speed</div>
              <div className="font-bold text-gray-900">15 km/h</div>
            </div>
            <div className="bg-gray-50 p-3 rounded border border-gray-100">
              <div className="text-sm text-gray-500 mb-1">Est. Landfall</div>
              <div className="font-bold text-gray-900">48 Hours</div>
            </div>
          </div>
        </div>

        {/* Cyclone Risk Assessment */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Cyclone Category Scale
          </h2>
          <div className="space-y-3">
            {cycloneScale.map((scale, idx) =>
            <div
              key={idx}
              className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all ${scale.active ? `${scale.color} ${scale.border} shadow-md transform scale-105` : `bg-white border-gray-100 opacity-70`}`}>
              
                <div
                className={`font-bold ${scale.active ? scale.text : 'text-gray-700'}`}>
                
                  {scale.category}
                </div>
                <div
                className={`text-sm font-medium ${scale.active ? scale.text : 'text-gray-500'}`}>
                
                  {scale.speed}
                </div>
              </div>
            )}
          </div>
          <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200 text-sm text-gray-600">
            <p className="font-semibold text-gray-900 mb-1">
              Current Status: Category 2
            </p>
            <p>
              Moderate damage expected to poorly constructed signs and piers.
              Coastal flooding possible.
            </p>
          </div>
        </div>
      </div>

      {/* Nearest Relief Shelters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-6">
          <BuildingIcon className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-900">
            Coastal Relief Shelters
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {shelters.map((shelter, idx) =>
          <div
            key={idx}
            className="border border-gray-200 rounded-lg p-4 hover:border-green-500 transition-colors bg-gray-50">
            
              <h3 className="font-bold text-gray-900 mb-2">{shelter.name}</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-start gap-2">
                  <MapPinIcon className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>
                    {shelter.location} ({shelter.distance})
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <WindIcon className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span>Capacity: {shelter.capacity}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-500">
                    <PhoneIcon className="w-3 h-3" />
                    <span>{shelter.contact}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Donation Section */}
      <div className="bg-green-50 rounded-lg shadow-sm border border-green-200 p-8 text-center md:text-left">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <div className="bg-green-100 p-3 rounded-full">
                <HeartIcon className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-green-900">
                Cyclone Relief Fund
              </h2>
            </div>
            <p className="text-green-800 mb-6 text-lg">
              Support coastal communities preparing for and recovering from
              Cyclone Remal. Your donation provides emergency shelter, food, and
              medical care.
            </p>

            <div className="bg-white rounded-lg p-6 border border-green-100 shadow-sm inline-block w-full md:w-auto text-left">
              <h4 className="font-bold text-gray-900 mb-4 border-b pb-2">
                Bank Transfer Details
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
                <div>
                  <span className="text-gray-500">Organization:</span>{' '}
                  <span className="font-medium text-gray-900">
                    Cyclone Preparedness Programme
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Bank:</span>{' '}
                  <span className="font-medium text-gray-900">
                    Janata Bank Ltd
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Account Name:</span>{' '}
                  <span className="font-medium text-gray-900">
                    Cyclone Relief Fund 2026
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Account No:</span>{' '}
                  <span className="font-bold text-green-700 tracking-wider">
                    9876-5432-1098-7654
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Branch:</span>{' '}
                  <span className="font-medium text-gray-900">
                    Agrabad, Chittagong
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <span className="text-gray-500 text-sm">
                    bKash / Mobile Banking:
                  </span>
                  <span className="font-bold text-pink-600 text-lg tracking-wider">
                    01800-000000
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-shrink-0 w-full md:w-auto">
            <button className="w-full md:w-auto bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-10 rounded-lg shadow-lg transition-colors text-lg flex items-center justify-center gap-2">
              <HeartIcon className="w-5 h-5 fill-current" />
              Donate Now
            </button>
          </div>
        </div>
      </div>
    </motion.div>);

}