import React, { useState, useRef, useEffect, forwardRef } from 'react';
import { ChevronDown, Check, ChevronUp } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility function
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const FormDropdown = forwardRef(
  (
    {
      options,
      placeholder = 'Select an option',
      className,
      disabled = false,
      error,
      label,
      mb,
      value, // value directly from react-hook-form
      onChange, // onChange from react-hook-form
      name,
      ...props
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [showScrollArrows, setShowScrollArrows] = useState(false);
    const dropdownRef = useRef(null);
    const menuRef = useRef(null);
    const scrollIntervalRef = useRef(null);

    const selectedOption = options.find(
      (option) => option.value === String(value)
    );

    useEffect(() => {
      const handleClickOutside = (event) => {
        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(event.target)
        ) {
          setIsOpen(false);
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        if (scrollIntervalRef.current) {
          clearInterval(scrollIntervalRef.current);
        }
      };
    }, []);

    const handleSelect = (optionValue) => {
      setIsOpen(false);
      onChange?.(String(optionValue)); // update react-hook-form value
    };

    const toggleDropdown = () => {
      if (!disabled) {
        setIsOpen(!isOpen);
      }
    };

    const startScrolling = (direction) => {
      if (scrollIntervalRef.current) {
        clearInterval(scrollIntervalRef.current);
      }

      scrollIntervalRef.current = setInterval(() => {
        if (menuRef.current) {
          const scrollAmount = 2;
          if (direction === 'up') {
            menuRef.current.scrollTop -= scrollAmount;
          } else {
            menuRef.current.scrollTop += scrollAmount;
          }
        }
      }, 10);
    };

    const stopScrolling = () => {
      if (scrollIntervalRef.current) {
        clearInterval(scrollIntervalRef.current);
        scrollIntervalRef.current = null;
      }
    };

    const checkScrollability = () => {
      if (menuRef.current) {
        const { scrollHeight, clientHeight } = menuRef.current;
        setShowScrollArrows(scrollHeight > clientHeight);
      }
    };

    useEffect(() => {
      if (isOpen) {
        setTimeout(checkScrollability, 100);
      }
    }, [isOpen]);

    return (
      <div className={cn('w-full mt-[8px]', className)}>
        {label && (
          <label
            className={`font-medium text-[13px] text-[#000000] font-Figtree ${
              mb ? mb : 'mb-1'
            } block`}
          >
            {label}
          </label>
        )}

        <div ref={dropdownRef} className="relative">
          {/* Hidden input for react-hook-form */}
          <input
            ref={ref}
            type="hidden"
            name={name}
            value={value || ''}
            {...props}
          />

          {/* Trigger Button */}
          <button
            type="button"
            onClick={toggleDropdown}
            disabled={disabled}
            className={cn(
              'w-full h-[38px] bg-[#F3F3F3] rounded px-2 text-left',
              'flex items-center justify-between gap-3',
              'hover:bg-[#EBEBEB] focus:outline-none focus:ring-2 focus:ring-primary/20',
              'transition-all duration-200 ease-in-out',
              'font-normal text-[13px] text-black font-figtree',
              disabled && 'opacity-50 cursor-not-allowed',
              error && 'ring-2 ring-red-500/20 border-red-300',
              isOpen && 'ring-2 ring-primary/20'
            )}
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              {selectedOption?.icon && (
                <div className="flex-shrink-0 w-4 h-4 text-muted-foreground">
                  {selectedOption.icon}
                </div>
              )}
              <span
                className={cn(
                  'truncate',
                  selectedOption ? 'text-black' : 'text-gray-500'
                )}
              >
                {selectedOption?.label || placeholder}
              </span>
            </div>

            <div className="w-[29px] flex items-center justify-center">
              <ChevronDown
                className={cn(
                  'w-3 h-3 text-[#1d1c1c] transition-transform duration-200',
                  isOpen && 'transform rotate-180'
                )}
              />
            </div>
          </button>

          {/* Dropdown Menu */}
          {isOpen && (
            <div
              className={cn(
                'absolute top-full left-0 right-0 mt-1 z-50',
                'bg-white border border-gray-200 rounded shadow-lg',
                'overflow-hidden',
                'animate-in fade-in-0 zoom-in-95 slide-in-from-top-2 duration-200'
              )}
            >
              {/* Top Scroll Arrow */}
              {showScrollArrows && (
                <div
                  className={cn(
                    'sticky top-0 z-10 bg-white border-b border-gray-100',
                    'flex items-center justify-center h-8 cursor-pointer',
                    'hover:bg-gray-50 transition-colors duration-150',
                    'opacity-70 hover:opacity-100'
                  )}
                  onMouseEnter={() => startScrolling('up')}
                  onMouseLeave={stopScrolling}
                >
                  <ChevronUp className="w-4 h-4 text-gray-400" />
                </div>
              )}

              {/* Menu Items */}
              <div
                ref={menuRef}
                className="max-h-60 overflow-y-auto py-1"
                onScroll={checkScrollability}
              >
                {options.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleSelect(option.value)}
                    className={cn(
                      'w-full px-3 py-2 text-left font-normal text-[13px] font-figtree',
                      'flex items-center gap-3',
                      'hover:bg-[#d8e4f0b8] transition-colors duration-150',
                      'focus:outline-none focus:bg-gray-50',
                      value === option.value && [
                        'bg-primary/10 text-primary',
                        'hover:bg-primary/10',
                      ]
                    )}
                  >
                    {option.icon && (
                      <div className="flex-shrink-0 w-4 h-4">{option.icon}</div>
                    )}

                    <span className="flex-1 truncate text-black">
                      {option.label}
                    </span>

                    {value === option.value && (
                      <Check className="w-4 h-4 flex-shrink-0 text-primary" />
                    )}
                  </button>
                ))}
              </div>

              {/* Bottom Scroll Arrow */}
              {showScrollArrows && (
                <div
                  className={cn(
                    'sticky bottom-0 z-10 bg-white border-t border-gray-100',
                    'flex items-center justify-center h-8 cursor-pointer',
                    'hover:bg-gray-50 transition-colors duration-150',
                    'opacity-70 hover:opacity-100'
                  )}
                  onMouseEnter={() => startScrolling('down')}
                  onMouseLeave={stopScrolling}
                >
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </div>
              )}
            </div>
          )}
        </div>

        {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      </div>
    );
  }
);

FormDropdown.displayName = 'FormDropdown';

// Generate hours options
export const generateHoursOptions = (max = 150) => {
  return Array.from({ length: max }, (_, i) => {
    const hour = i + 1;
    return {
      value: hour.toString(),
      label: `${hour} ${hour > 1 ? 'hours' : 'hour'}`,
    };
  });
};

export default FormDropdown;
