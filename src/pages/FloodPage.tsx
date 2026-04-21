import React from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangleIcon,
  MapPinIcon,
  PhoneIcon,
  BuildingIcon,
  CloudRainIcon,
  HeartIcon,
  UsersIcon } from
'lucide-react';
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
const rainfallData = [
{
  month: 'Jan',
  historical: 10,
  current: 12,
  deviation: 20
},
{
  month: 'Feb',
  historical: 20,
  current: 15,
  deviation: -25
},
{
  month: 'Mar',
  historical: 50,
  current: 45,
  deviation: -10
},
{
  month: 'Apr',
  historical: 120,
  current: 180,
  deviation: 50
},
{
  month: 'May',
  historical: 250,
  current: 380,
  deviation: 52
},
{
  month: 'Jun',
  historical: 350,
  current: 650,
  deviation: 85
},
{
  month: 'Jul',
  historical: 380,
  current: 720,
  deviation: 89
},
{
  month: 'Aug',
  historical: 320,
  current: 300,
  deviation: -6
},
{
  month: 'Sep',
  historical: 250,
  current: 260,
  deviation: 4
},
{
  month: 'Oct',
  historical: 150,
  current: 140,
  deviation: -6
},
{
  month: 'Nov',
  historical: 30,
  current: 25,
  deviation: -16
},
{
  month: 'Dec',
  historical: 10,
  current: 5,
  deviation: -50
}];

const shelters = [
{
  name: 'Motijheel Government Primary School',
  location: 'Motijheel, Dhaka',
  capacity: 500,
  distance: '1.2 km',
  contact: '01711-000001'
},
{
  name: 'Dhaka University Gymnasium',
  location: 'Shahbagh, Dhaka',
  capacity: 1200,
  distance: '3.5 km',
  contact: '01711-000002'
},
{
  name: 'Mirpur Indoor Stadium',
  location: 'Mirpur, Dhaka',
  capacity: 2500,
  distance: '8.0 km',
  contact: '01711-000003'
},
{
  name: 'Banani Bidyaniketan School',
  location: 'Banani, Dhaka',
  capacity: 800,
  distance: '5.2 km',
  contact: '01711-000004'
},
{
  name: 'Uttara High School & College',
  location: 'Uttara, Dhaka',
  capacity: 1500,
  distance: '12.4 km',
  contact: '01711-000005'
},
{
  name: 'Badda Alatunnesa School',
  location: 'Badda, Dhaka',
  capacity: 600,
  distance: '4.1 km',
  contact: '01711-000006'
}];

export function FloodPage() {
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
        Flood Monitoring & Relief
      </h1>

      {/* Flood Alert Banner */}
      <div className="bg-red-50 border-2 border-red-400 rounded-lg p-5 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="bg-red-100 p-2 rounded-full mt-1">
            <AlertTriangleIcon className="w-8 h-8 text-red-600 flex-shrink-0" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-red-900 mb-1">
              SEVERE FLOOD WARNING - ACTIVE
            </h3>
            <p className="text-red-800 font-medium mb-2">
              Heavy monsoon rainfall has caused river levels to rise
              dramatically. Immediate evacuation recommended for low-lying
              areas.
            </p>
            <div className="bg-white/50 rounded p-3 inline-block border border-red-200">
              <span className="font-semibold text-red-900">
                Affected Areas:
              </span>{' '}
              Sylhet, Sunamganj, Netrokona, and northern parts of Dhaka
              division.
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Rainfall Data Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <CloudRainIcon className="w-5 h-5 text-blue-500" />
            <h2 className="text-lg font-semibold text-gray-900">
              Average Rainfall Data (Dhaka)
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">
                    Month
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">
                    Historical Avg (mm)
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">
                    Current Year (mm)
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">
                    Deviation
                  </th>
                </tr>
              </thead>
              <tbody>
                {rainfallData.map((row, idx) =>
                <tr
                  key={row.month}
                  className={`border-b border-gray-100 ${row.deviation > 50 ? 'bg-red-50' : idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                  
                    <td className="py-3 px-4 font-medium text-gray-900">
                      {row.month}
                    </td>
                    <td className="text-center py-3 px-4 text-gray-600">
                      {row.historical}
                    </td>
                    <td
                    className={`text-center py-3 px-4 font-semibold ${row.deviation > 50 ? 'text-red-600' : 'text-gray-900'}`}>
                    
                      {row.current}
                    </td>
                    <td className="text-center py-3 px-4">
                      <span
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${row.deviation > 50 ? 'bg-red-100 text-red-800' : row.deviation > 0 ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                      
                        {row.deviation > 0 ? '+' : ''}
                        {row.deviation}%
                      </span>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Rainfall Comparison Chart */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Rainfall Comparison (Historical vs Current)
          </h2>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart
              data={rainfallData}
              margin={{
                top: 20,
                right: 30,
                left: 0,
                bottom: 5
              }}>
              
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis
                label={{
                  value: 'Rainfall (mm)',
                  angle: -90,
                  position: 'insideLeft'
                }} />
              
              <Tooltip
                cursor={{
                  fill: '#f3f4f6'
                }} />
              
              <Legend />
              <Bar
                dataKey="historical"
                name="Historical Avg"
                fill="#16a34a"
                radius={[4, 4, 0, 0]} />
              
              <Bar
                dataKey="current"
                name="Current Year"
                fill="#3b82f6"
                radius={[4, 4, 0, 0]} />
              
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Nearest Relief Shelters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-6">
          <BuildingIcon className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-900">
            Nearest Relief Shelters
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
                <div className="flex items-center gap-2">
                  <UsersIcon className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span>Capacity: {shelter.capacity} people</span>
                </div>
                <div className="flex items-center gap-2">
                  <PhoneIcon className="w-4 h-4 text-gray-500 flex-shrink-0" />
                  <span>{shelter.contact}</span>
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
                Help Flood Victims
              </h2>
            </div>
            <p className="text-green-800 mb-6 text-lg">
              Your contribution can provide emergency food, clean water, and
              medical supplies to families affected by the devastating floods.
            </p>

            <div className="bg-white rounded-lg p-6 border border-green-100 shadow-sm inline-block w-full md:w-auto text-left">
              <h4 className="font-bold text-gray-900 mb-4 border-b pb-2">
                Bank Transfer Details
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
                <div>
                  <span className="text-gray-500">Organization:</span>{' '}
                  <span className="font-medium text-gray-900">
                    Bangladesh Disaster Relief Fund
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Bank:</span>{' '}
                  <span className="font-medium text-gray-900">
                    Sonali Bank Ltd
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Account Name:</span>{' '}
                  <span className="font-medium text-gray-900">
                    Flood Relief Fund 2026
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Account No:</span>{' '}
                  <span className="font-bold text-green-700 tracking-wider">
                    1234-5678-9012-3456
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Branch:</span>{' '}
                  <span className="font-medium text-gray-900">
                    Motijheel, Dhaka
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Routing No:</span>{' '}
                  <span className="font-medium text-gray-900">110270348</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <span className="text-gray-500 text-sm">
                    bKash / Mobile Banking:
                  </span>
                  <span className="font-bold text-pink-600 text-lg tracking-wider">
                    01700-000000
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