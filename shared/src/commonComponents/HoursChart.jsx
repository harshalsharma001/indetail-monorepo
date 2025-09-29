import React from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

const HoursChart = ({ days, totalBilable, totalLogged, totalVariance }) => {
  // Convert "HH:MM" string to decimal hours
  const timeToHours = (time) => {
    if (!time) return 0;
    const [h, m] = time.split(':').map(Number);
    return h + m / 60;
  };

  const chartData = days.map((d) => ({
    day: new Date(d.date).getDate(), // day number for X-axis
    logged: timeToHours(d.logged),
    billable: timeToHours(d.billable),
  }));

  return (
    <div
      className="p-6 bg-white rounded shadow border mt-6"
      style={{ borderColor: '#e2e8f0' }}
    >
      {/* Chart */}
      <div className="mb-4">
        <h2 className="font-semibold text-lg mb-1">
          Combined Team Hours - August 2025
        </h2>
        <p className="text-sm text-gray-500 mb-3">
          Daily Average - {totalBilable} Hours (All Team Members)
        </p>

        <div style={{ width: '100%', height: 300 }}>
  <ResponsiveContainer>
    <BarChart
      data={chartData}
      margin={{ top: 20, right: 10, left: 0, bottom: 5 }}
    >
      <XAxis dataKey="day" />

      {/* Custom Tooltip */}
      <Tooltip
        cursor={{ fill: 'transparent' }}
        content={({ active, payload, label }) => {
          if (!active || !payload || !payload.length) return null;

          const billableData = payload.find((p) => p.dataKey === 'billable');
          if (!billableData) return null;

          return (
            <div
              style={{
                backgroundColor: 'white',
                border: '1px solid #ccc',
                padding: '5px 10px',
                borderRadius: 4,
                fontSize: 12,
              }}
            >
              <div>Day: {label}</div>
              <div style={{ color: billableData.fill }}>
                {billableData.value.toFixed(2)} hrs
              </div>
            </div>
          );
        }}
      />

      {/* Billable Hours Only (Blue) */}
      <Bar
        dataKey="billable"
        fill="#217093"
        onMouseEnter={(e) => e.target.setAttribute('fill', '#3182a3')}
        onMouseLeave={(e) => e.target.setAttribute('fill', '#217093')}
      />
    </BarChart>
  </ResponsiveContainer>
</div>

      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-bluePrimary text-white">
            <tr>
              <th className="py-2 px-4 text-left">Date</th>
              <th className="py-2 px-4 text-right">Logged</th>
              <th className="py-2 px-4 text-right">Billable</th>
              <th className="py-2 px-4 text-right">Variance</th>
            </tr>
          </thead>
          <tbody>
            {days?.map((d, index) => (
              <tr
                key={index}
                className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}
              >
                <td className="py-2 px-4">
                  {new Date(d.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </td>
                <td className="py-2 px-4 text-right">{d.logged}</td>
                <td className="py-2 px-4 text-right">{d.billable}</td>
                <td
                  className={`py-2 px-4 text-right ${
                    d.variance.startsWith('-')
                      ? 'text-red-600'
                      : d.variance === '00:00'
                      ? 'text-gray-600'
                      : 'text-green-600'
                  }`}
                >
                  {d.variance.startsWith('+') || d.variance === '00:00'
                    ? d.variance
                    : `+${d.variance}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="flex justify-between mt-4 gap-4">
          <div className="flex flex-col items-center p-4 w-1/3">
            <span className="text-xl font-bold text-[#277891]">
              {totalLogged}
            </span>
            <span className="text-sm text-gray-500">Total Logged Hours</span>
          </div>

          <div className="flex flex-col items-center p-4 w-1/3">
            <span className="text-xl font-bold text-[#16A34A]">
              {totalBilable}
            </span>
            <span className="text-sm text-gray-500">Total Billable Hours</span>
          </div>

          <div className="flex flex-col items-center bg-white p-4 w-1/3">
            <span
              className={`text-xl font-bold ${
                totalVariance?.startsWith('-')
                  ? 'text-red-600'
                  : 'text-green-600'
              }`}
            >
              {totalVariance || '00:00'}
            </span>

            <span className="text-sm text-gray-500">Total Variance</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HoursChart;
