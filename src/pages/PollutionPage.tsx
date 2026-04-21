import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangleIcon, WindIcon } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer } from
'recharts';
const dhakaAQI = {
  aqi: 178,
  pm25: 95,
  pm10: 145,
  no2: 42,
  so2: 18,
  co: 1.2,
  o3: 35
};
const top10Countries = [
{
  rank: 1,
  country: 'Bangladesh',
  aqi: 178,
  pm25: 95,
  status: 'Unhealthy'
},
{
  rank: 2,
  country: 'Pakistan',
  aqi: 164,
  pm25: 88,
  status: 'Unhealthy'
},
{
  rank: 3,
  country: 'India',
  aqi: 159,
  pm25: 84,
  status: 'Unhealthy'
},
{
  rank: 4,
  country: 'Mongolia',
  aqi: 152,
  pm25: 79,
  status: 'Unhealthy'
},
{
  rank: 5,
  country: 'China',
  aqi: 147,
  pm25: 75,
  status: 'Unhealthy for Sensitive'
},
{
  rank: 6,
  country: 'Indonesia',
  aqi: 138,
  pm25: 68,
  status: 'Unhealthy for Sensitive'
},
{
  rank: 7,
  country: 'Vietnam',
  aqi: 132,
  pm25: 64,
  status: 'Unhealthy for Sensitive'
},
{
  rank: 8,
  country: 'Nepal',
  aqi: 128,
  pm25: 61,
  status: 'Unhealthy for Sensitive'
},
{
  rank: 9,
  country: 'Thailand',
  aqi: 119,
  pm25: 56,
  status: 'Unhealthy for Sensitive'
},
{
  rank: 10,
  country: 'Egypt',
  aqi: 112,
  pm25: 52,
  status: 'Unhealthy for Sensitive'
}];

const aqiScale = [
{
  range: '0-50',
  level: 'Good',
  color: 'bg-green-500',
  textColor: 'text-green-700'
},
{
  range: '51-100',
  level: 'Moderate',
  color: 'bg-yellow-500',
  textColor: 'text-yellow-700'
},
{
  range: '101-150',
  level: 'Unhealthy for Sensitive',
  color: 'bg-orange-500',
  textColor: 'text-orange-700'
},
{
  range: '151-200',
  level: 'Unhealthy',
  color: 'bg-red-500',
  textColor: 'text-red-700'
},
{
  range: '201-300',
  level: 'Very Unhealthy',
  color: 'bg-purple-500',
  textColor: 'text-purple-700'
},
{
  range: '301+',
  level: 'Hazardous',
  color: 'bg-red-900',
  textColor: 'text-red-900'
}];

export function PollutionPage() {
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
        Air Quality & Pollution Monitoring
      </h1>

      {/* Alert Banner */}
      {dhakaAQI.aqi > 100 &&
      <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertTriangleIcon className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900 mb-1">
                Air Quality Alert - Unhealthy Levels
              </h3>
              <p className="text-sm text-red-800 mb-2">
                Current AQI in Dhaka is {dhakaAQI.aqi}, which is considered
                unhealthy. Everyone may begin to experience health effects.
              </p>
              <ul className="text-sm text-red-800 space-y-1">
                <li>• Wear a mask when going outdoors</li>
                <li>• Avoid prolonged outdoor activities</li>
                <li>• Keep windows closed</li>
                <li>• Use air purifiers indoors</li>
              </ul>
            </div>
          </div>
        </div>
      }

      {/* Dhaka Current AQI */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Dhaka Air Quality Index (AQI)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col items-center justify-center p-8 bg-red-50 rounded-lg border-2 border-red-300">
            <WindIcon className="w-12 h-12 text-red-600 mb-3" />
            <div className="text-5xl font-bold text-red-600 mb-2">
              {dhakaAQI.aqi}
            </div>
            <div className="text-lg font-semibold text-red-900">Unhealthy</div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">PM2.5</div>
              <div className="text-2xl font-bold text-gray-900">
                {dhakaAQI.pm25}
              </div>
              <div className="text-xs text-gray-500">µg/m³</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">PM10</div>
              <div className="text-2xl font-bold text-gray-900">
                {dhakaAQI.pm10}
              </div>
              <div className="text-xs text-gray-500">µg/m³</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">NO₂</div>
              <div className="text-2xl font-bold text-gray-900">
                {dhakaAQI.no2}
              </div>
              <div className="text-xs text-gray-500">ppb</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">SO₂</div>
              <div className="text-2xl font-bold text-gray-900">
                {dhakaAQI.so2}
              </div>
              <div className="text-xs text-gray-500">ppb</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">CO</div>
              <div className="text-2xl font-bold text-gray-900">
                {dhakaAQI.co}
              </div>
              <div className="text-xs text-gray-500">ppm</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">O₃</div>
              <div className="text-2xl font-bold text-gray-900">
                {dhakaAQI.o3}
              </div>
              <div className="text-xs text-gray-500">ppb</div>
            </div>
          </div>
        </div>
      </div>

      {/* Top 10 Polluted Countries Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Top 10 Most Polluted Countries
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Rank
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Country
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  AQI
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  PM2.5 (µg/m³)
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {top10Countries.map((row, idx) =>
              <tr
                key={row.rank}
                className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                
                  <td className="py-3 px-4 font-medium text-gray-900">
                    {row.rank}
                  </td>
                  <td className="py-3 px-4 font-medium text-gray-900">
                    {row.country}
                  </td>
                  <td className="text-center py-3 px-4">
                    <span
                    className={`inline-block px-3 py-1 rounded-full font-semibold ${row.aqi > 150 ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}>
                    
                      {row.aqi}
                    </span>
                  </td>
                  <td className="text-center py-3 px-4 text-gray-700">
                    {row.pm25}
                  </td>
                  <td className="py-3 px-4">
                    <span
                    className={`text-sm font-medium ${row.aqi > 150 ? 'text-red-700' : 'text-orange-700'}`}>
                    
                      {row.status}
                    </span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pollution Comparison Chart */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Top 10 Countries AQI Comparison
        </h2>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={top10Countries}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="country"
              angle={-45}
              textAnchor="end"
              height={100} />
            
            <YAxis
              label={{
                value: 'AQI',
                angle: -90,
                position: 'insideLeft'
              }} />
            
            <Tooltip />
            <Legend />
            <Bar dataKey="aqi" fill="#16a34a" name="Air Quality Index" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* AQI Scale Reference */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Air Quality Index (AQI) Scale
        </h2>
        <div className="space-y-3">
          {aqiScale.map((scale) =>
          <div key={scale.range} className="flex items-center gap-4">
              <div
              className={`w-24 h-10 ${scale.color} rounded-lg flex items-center justify-center text-white font-semibold text-sm`}>
              
                {scale.range}
              </div>
              <div className={`font-semibold ${scale.textColor}`}>
                {scale.level}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>);

}