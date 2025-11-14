'use client';

const MatrixCard = ({ metrics = [], className = '' }) => {
  const colorClassMap = {
    blue: 'bg-blue',
    orange: 'bg-orange',
    blueShade: 'bg-blueShade',
    darkBlue: 'bg-navyBlue',
  };

  return (
    <div
      className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 ${className}`}
    >
      {metrics.map((metric, idx) => {
        const backgroundClass = metric.themeColor
          ? colorClassMap[metric.themeColor] || 'bg-gray-500'
          : '';

        const inlineStyle =
          !metric.themeColor && metric.bgColor
            ? { backgroundColor: metric.bgColor }
            : {};

        return (
          <div
            key={metric.title + idx}
            className={`flex flex-col cursor-pointer justify-center items-center rounded-md p-4 sm:p-8 aspect-[5/2] transition-all duration-200 hover:shadow-lg ${backgroundClass}`}
            style={inlineStyle}
          >
            <p className="text-white text-[10px] sm:text-[11px] md:text-[12px] lg:text-[13px] font-Figtree font-semibold text-center leading-tight mb-1 sm:mb-2">
              {metric.title}
            </p>
            <p className="text-white text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] xl:text-[38px] font-Figtree font-medium leading-none mb-0">
              {metric.value !== null && metric.value !== undefined
                ? metric.value
                : metric.title === 'TEAM MEMBERS'
                ? 0
                : '00:00'}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default MatrixCard;
