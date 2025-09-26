import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const HoursChart = ({ data }) => {
  // Calculate totals for footer
  const totalLogged = data.reduce((sum, d) => sum + d.logged, 0);
  const totalBillable = data.reduce((sum, d) => sum + d.billable, 0);
  const totalVariance = data.reduce(
    (sum, d) => sum + (d.billable - d.logged),
    0
  );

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
          Daily Average - {(totalLogged / data.length).toFixed(2)} Hours (All
          Team Members)
        </p>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <BarChart
              data={data}
              margin={{ top: 20, right: 10, left: 0, bottom: 5 }}
            >
              {/* <CartesianGrid strokeDasharray="3 3" /> */}
              <XAxis
                dataKey="date"
                tickFormatter={(str) => {
                  const d = new Date(str);
                  return d.getDate();
                }}
              />
              {/* <YAxis /> */}
              <Tooltip formatter={(value) => `${value} hrs`} />
              <Bar dataKey="logged" fill="#217093" />
              <Bar dataKey="billable" fill="#F39200" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-bluePrimary text-white ">
            <tr>
              <th className="py-2 px-4 text-left">Date</th>
              <th className="py-2 px-4 text-right">Logged</th>
              <th className="py-2 px-4 text-right">Billable</th>
              <th className="py-2 px-4 text-right">Variance</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d, index) => {
              const variance = d.billable - d.logged;
              return (
                <tr
                  key={index}
                  className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}
                >
                  <td className="py-2 px-4">
                    {new Date(d.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </td>
                  <td className="py-2 px-4 text-right">
                    {d.logged.toFixed(2)}
                  </td>
                  <td className="py-2 px-4 text-right">
                    {d.billable.toFixed(2)}
                  </td>
                  <td
                    className={`py-2 px-4 text-right ${
                      variance < 0
                        ? 'text-red-600'
                        : variance > 0
                        ? 'text-green-600'
                        : 'text-green-600'
                    }`}
                  >
                    {variance < 0
                      ? variance.toFixed(2)
                      : `+${variance.toFixed(2)}`}
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot className="bg-gray-100 font-semibold">
            <tr>
              <td className="py-2 px-4">Total</td>
              <td className="py-2 px-4 text-right">{totalLogged.toFixed(1)}</td>
              <td className="py-2 px-4 text-right">
                {totalBillable.toFixed(1)}
              </td>
              <td
                className={`py-2 px-4 text-right ${
                  totalVariance < 0 ? 'text-red-600' : 'text-green-600'
                }`}
              >
                {totalVariance.toFixed(1)}
              </td>
            </tr>
          </tfoot>
        </table>

        <div className="flex justify-between mt-4 gap-4">
          {/* Total Logged Hours */}
          <div className="flex flex-col items-center  p-4 w-1/3">
            <span className="text-xl font-bold text-[#277891]">331.0</span>
            <span className="text-sm text-gray-500">Total Logged Hours</span>
          </div>

          {/* Total Billable Hours */}
          <div className="flex flex-col items-center  p-4 w-1/3">
            <span className="text-xl font-bold text-[#16A34A]">291.5</span>
            <span className="text-sm text-gray-500">Total Billable Hours</span>
          </div>

          {/* Total Variance */}
          <div className="flex flex-col items-center bg-white p-4 w-1/3">
            <span
              className={`text-xl font-bold ${
                -39.5 < 0 ? 'text-[#dc2626]' : 'text-green-600'
              }`}
            >
              -39.5
            </span>
            <span className="text-sm text-gray-500">Total Variance</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HoursChart;
