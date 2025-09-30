import React from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import {
  formatDate,
  formatDateLong,
  returnColor,
} from '../commonFunction/CommonFunction';
import { images } from '../utils/Images';
import Image from 'next/image';
import { useSelector } from 'react-redux';
import { PROJECT_TYPES } from '../utils/Constant';

const HoursChart = ({
  days,
  totalBilable,
  totalLogged,
  totalVariance,
  selectedMonth,
  selectedMember,
}) => {
  const userType = useSelector((state) => state.user.userDetail?.type);
  const isAdmin = userType === PROJECT_TYPES.ADMIN;

  const timeToHours = (time) => {
    if (!time) return 0;
    const [h, m] = time.split(':').map(Number);
    return h + m / 60;
  };

  const chartData = days.map((d) => ({
    day: new Date(d.date).getDate(),
    logged: timeToHours(d.logged),
    billable: timeToHours(d.billable),
  }));

  return (
    <div
      className="p-6 bg-white rounded shadow border mt-6"
      style={{ borderColor: '#e2e8f0' }}
    >
      <div className="mb-4">
        <h2 className="font-semibold text-[24px] mb-1 text-[#020817] flex items-center gap-2">
          <Image src={images.HoursImg} alt="Hours" className="w-5 h-5" />
          <span>
            {isAdmin
              ? `${selectedMember?.label || selectedMember} - ${
                  selectedMonth && formatDate(selectedMonth)
                }`
              : 'Hours Overview'}
          </span>
        </h2>

        <p className="text-[14px] text-lightGreyText mb-3">
          Daily Average - {totalBilable} Hours {isAdmin && '(All Team Members)'}
        </p>

        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <BarChart
              data={chartData}
              margin={{ top: 20, right: 10, left: 0, bottom: 5 }}
            >
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748b' }} />

              <Tooltip
                cursor={{ fill: 'transparent' }}
                content={({ active, payload, label }) => {
                  if (!active || !payload || !payload.length) return null;

                  const billableData = payload.find(
                    (p) => p.dataKey === 'billable'
                  );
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

              <Bar
                dataKey="billable"
                fill="#217093"
                activeBar={{ fill: '#3182a3' }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full ">
          <thead className="bg-bluePrimary text-white font-medium text-[12px]">
            <tr>
              <th className="py-2 px-4 text-left rounded-tl-md">Date</th>
              <th className="py-2 px-4 text-right">Logged</th>
              <th className="py-2 px-4 text-right">Billable</th>
              <th className="py-2 px-4 text-right rounded-tr-md">Variance</th>
            </tr>
          </thead>
          <tbody className="border border-gray-200 rounded-bl-md  rounded-br-md">
            {days?.map((d, index) => (
              <tr
                key={index}
                className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}
              >
                <td className="py-2 px-4 text-[12px] font-medium">
                  {formatDateLong(d.date)}
                </td>

                <td className="py-2 px-4 text-right text-[12px] font-medium">
                  {d.logged}
                </td>
                <td className="py-2 px-4 text-right text-[12px] font-medium">
                  {d.billable}
                </td>

                <td
                  className={`px-4 py-2 text-right text-[12px] font-medium ${
                    index === days.length - 1 ? 'rounded-br-lg' : ''
                  } ${returnColor(d?.variance)}`}
                >
                  {d?.variance ?? 'NA'}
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
            <span className="text-[12px] text-lightGreyText">
              Total Logged Hours
            </span>
          </div>

          <div className="flex flex-col items-center p-4 w-1/3">
            <span className="text-xl font-bold text-[#16A34A]">
              {totalBilable}
            </span>
            <span className="text-[12px] text-lightGreyText">
              Total Billable Hours
            </span>
          </div>

          <div className="flex flex-col items-center bg-white p-4 w-1/3">
            <span className={`text-xl font-bold ${returnColor(totalVariance)}`}>
              {totalVariance || '00:00'}
            </span>

            <span className="text-[12px] text-lightGreyText">
              Total Variance
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HoursChart;
