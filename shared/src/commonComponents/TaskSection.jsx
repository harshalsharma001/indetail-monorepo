"use client";

const TaskSection = () => {
  const legends = [
    { label: "All Tasks", color: "transparent" },
    { label: "Pending", color: "#E0F2F9" },
    { label: "In Progress", color: "#EAEAEA" },
    { label: "Completed", color: "#E6EFB5" },
    { label: "Invoiced", color: "#CFDEE5" },
  ];

  return (
    <div className="w-full">
      {/* Desktop Layout */}
      <div className="hidden sm:flex flex-wrap items-center gap-4 lg:gap-6 text-[12px] font-Figtree text-black">
        {legends.map((legend, index) => (
          <div key={index} className="flex items-center gap-2">
            {legend.color !== "transparent" && (
              <div
                className="w-4 h-4 rounded-full border border-[#C4C4C4] flex-shrink-0"
                style={{ backgroundColor: legend.color }}
              />
            )}
            <span className="whitespace-nowrap">{legend.label}</span>
            
          </div>
        ))}
      </div>

      {/* Mobile Layout */}
      <div className="sm:hidden">
        <div className="grid grid-cols-2 gap-2 text-[11px] font-Figtree text-black">
          {legends.map((legend, index) => (
            <div key={index} className="flex items-center gap-2">
                {legend.color !== "transparent" && (
                <div
                  className="w-3 h-3 rounded-full border border-[#C4C4C4] flex-shrink-0"
                  style={{ backgroundColor: legend.color }}
                />
              )}
              <span className="truncate">{legend.label}</span>
            
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaskSection;
