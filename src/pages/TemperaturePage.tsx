import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangleIcon, ThermometerIcon } from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer } from
'recharts';
const fiveYearData = [
{
  year: 2021,
  jan: 19,
  feb: 22,
  mar: 27,
  apr: 30,
  may: 32,
  jun: 33,
  jul: 32,
  aug: 32,
  sep: 31,
  oct: 29,
  nov: 25,
  dec: 20,
  annual: 27.7
},
{
  year: 2022,
  jan: 18,
  feb: 21,
  mar: 28,
  apr: 31,
  may: 33,
  jun: 34,
  jul: 33,
  aug: 33,
  sep: 32,
  oct: 28,
  nov: 24,
  dec: 19,
  annual: 27.8
},
{
  year: 2023,
  jan: 20,
  feb: 23,
  mar: 29,
  apr: 32,
  may: 34,
  jun: 35,
  jul: 34,
  aug: 34,
  sep: 32,
  oct: 30,
  nov: 26,
  dec: 21,
  annual: 29.2
},
{
  year: 2024,
  jan: 19,
  feb: 22,
  mar: 28,
  apr: 31,
  may: 33,
  jun: 34,
  jul: 33,
  aug: 33,
  sep: 31,
  oct: 29,
  nov: 25,
  dec: 20,
  annual: 28.2
},
{
  year: 2025,
  jan: 18,
  feb: 21,
  mar: 27,
  apr: 30,
  may: 32,
  jun: 33,
  jul: 32,
  aug: 32,
  sep: 31,
  oct: 28,
  nov: 24,
  dec: 19,
  annual: 27.3
}];

const recentMonthData = [
{
  date: 'Apr 1',
  min: 24,
  max: 34,
  avg: 29,
  humidity: 65
},
{
  date: 'Apr 2',
  min: 25,
  max: 35,
  avg: 30,
  humidity: 68
},
{
  date: 'Apr 3',
  min: 26,
  max: 36,
  avg: 31,
  humidity: 70
},
{
  date: 'Apr 4',
  min: 25,
  max: 35,
  avg: 30,
  humidity: 67
},
{
  date: 'Apr 5',
  min: 24,
  max: 34,
  avg: 29,
  humidity: 65
},
{
  date: 'Apr 6',
  min: 25,
  max: 35,
  avg: 30,
  humidity: 66
},
{
  date: 'Apr 7',
  min: 26,
  max: 36,
  avg: 31,
  humidity: 69
},
{
  date: 'Apr 8',
  min: 27,
  max: 37,
  avg: 32,
  humidity: 71
},
{
  date: 'Apr 9',
  min: 26,
  max: 36,
  avg: 31,
  humidity: 70
},
{
  date: 'Apr 10',
  min: 25,
  max: 35,
  avg: 30,
  humidity: 68
}];

const chartData = fiveYearData.map((d) => ({
  year: d.year,
  temperature: d.annual
}));
const forecastData = [
{
  date: 'Apr 22',
  temp: 36,
  alert: 'Heat Alert'
},
{
  date: 'Apr 23',
  temp: 37,
  alert: 'Heat Alert'
},
{
  date: 'Apr 24',
  temp: 35,
  alert: 'Heat Alert'
},
{
  date: 'Apr 25',
  temp: 34,
  alert: 'Moderate'
},
{
  date: 'Apr 26',
  temp: 33,
  alert: 'Moderate'
},
{
  date: 'Apr 27',
  temp: 32,
  alert: null
},
{
  date: 'Apr 28',
  temp: 31,
  alert: null
}];

export function TemperaturePage() {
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
        Temperature Monitoring - Dhaka
      </h1>

      {/* Previous 5 Years Data */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Previous 5 Years Temperature Data (°C)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Year
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  Jan
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  Feb
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  Mar
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  Apr
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  May
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  Jun
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  Jul
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  Aug
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  Sep
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  Oct
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  Nov
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  Dec
                </th>
                <th className="text-center py-3 px-4 font-semibold text-green-600">
                  Annual Avg
                </th>
              </tr>
            </thead>
            <tbody>
              {fiveYearData.map((row, idx) =>
              <tr
                key={row.year}
                className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                
                  <td className="py-3 px-4 font-medium text-gray-900">
                    {row.year}
                  </td>
                  <td className="text-center py-3 px-4 text-gray-700">
                    {row.jan}
                  </td>
                  <td className="text-center py-3 px-4 text-gray-700">
                    {row.feb}
                  </td>
                  <td className="text-center py-3 px-4 text-gray-700">
                    {row.mar}
                  </td>
                  <td className="text-center py-3 px-4 text-gray-700">
                    {row.apr}
                  </td>
                  <td className="text-center py-3 px-4 text-gray-700">
                    {row.may}
                  </td>
                  <td className="text-center py-3 px-4 text-gray-700">
                    {row.jun}
                  </td>
                  <td className="text-center py-3 px-4 text-gray-700">
                    {row.jul}
                  </td>
                  <td className="text-center py-3 px-4 text-gray-700">
                    {row.aug}
                  </td>
                  <td className="text-center py-3 px-4 text-gray-700">
                    {row.sep}
                  </td>
                  <td className="text-center py-3 px-4 text-gray-700">
                    {row.oct}
                  </td>
                  <td className="text-center py-3 px-4 text-gray-700">
                    {row.nov}
                  </td>
                  <td className="text-center py-3 px-4 text-gray-700">
                    {row.dec}
                  </td>
                  <td className="text-center py-3 px-4 font-semibold text-green-600">
                    {row.annual}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Month Data */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Recent Month Temperature - April 2026
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Date
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  Min Temp (°C)
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  Max Temp (°C)
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  Avg Temp (°C)
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  Humidity (%)
                </th>
              </tr>
            </thead>
            <tbody>
              {recentMonthData.map((row, idx) =>
              <tr
                key={row.date}
                className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                
                  <td className="py-3 px-4 font-medium text-gray-900">
                    {row.date}
                  </td>
                  <td className="text-center py-3 px-4 text-blue-600">
                    {row.min}
                  </td>
                  <td className="text-center py-3 px-4 text-red-600">
                    {row.max}
                  </td>
                  <td className="text-center py-3 px-4 text-gray-700">
                    {row.avg}
                  </td>
                  <td className="text-center py-3 px-4 text-gray-700">
                    {row.humidity}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Comparison Chart */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          5-Year Temperature Trend
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis
              label={{
                value: 'Temperature (°C)',
                angle: -90,
                position: 'insideLeft'
              }} />
            
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="temperature"
              stroke="#16a34a"
              strokeWidth={2}
              name="Annual Average" />
            
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 7-Day Forecast Alert System */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          7-Day Temperature Forecast & Alerts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {forecastData.map((day) =>
          <div
            key={day.date}
            className={`p-4 rounded-lg border-2 ${day.alert === 'Heat Alert' ? 'bg-red-50 border-red-300' : day.alert === 'Moderate' ? 'bg-orange-50 border-orange-300' : 'bg-green-50 border-green-300'}`}>
            
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-gray-900">{day.date}</span>
                <ThermometerIcon className="w-5 h-5 text-gray-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {day.temp}°C
              </div>
              {day.alert &&
            <div
              className={`flex items-center gap-2 text-sm font-medium ${day.alert === 'Heat Alert' ? 'text-red-700' : 'text-orange-700'}`}>
              
                  <AlertTriangleIcon className="w-4 h-4" />
                  <span>{day.alert}</span>
                </div>
            }
              {!day.alert &&
            <div className="text-sm font-medium text-green-700">Normal</div>
            }
            </div>
          )}
        </div>
      </div>
    </motion.div>);

}