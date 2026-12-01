'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Calendar, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

const MONTHS_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];
const DAYS_SHORT_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

interface CustomDatePickerFieldProps {
  label: string;
  value: string; // format YYYY-MM-DD
  onChange: (val: string) => void;
  required?: boolean;
  error?: string;
  helperText?: string;
  minYearOffset?: number; // misal 17 untuk usia minimal 17 tahun
  maxYearOffset?: number; // misal 65 untuk usia maksimal 65 tahun
}

export default function CustomDatePickerField({
  label,
  value,
  onChange,
  required = false,
  error,
  helperText,
  minYearOffset = 0,
  maxYearOffset = 85,
}: CustomDatePickerFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentYear = new Date().getFullYear();
  const defaultYear = currentYear - Math.max(minYearOffset, 25);
  const initialDate = value ? new Date(value) : new Date(defaultYear, 0, 1);

  const [viewYear, setViewYear] = useState<number>(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState<number>(initialDate.getMonth());

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const formatSlashDate = (isoDate: string) => {
    if (!isoDate) return '';
    const [year, month, day] = isoDate.split('-');
    return `${day}/${month}/${year}`;
  };

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayWeekday = new Date(viewYear, viewMonth, 1).getDay();

  const totalYears = Math.max(1, maxYearOffset - minYearOffset + 1);
  const yearsList = Array.from(
    { length: totalYears },
    (_, i) => currentYear - minYearOffset - i
  );

  const handleSelectDay = (day: number) => {
    const mm = String(viewMonth + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    onChange(`${viewYear}-${mm}-${dd}`);
    setIsOpen(false);
  };

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full text-left bg-white rounded-xl px-4 h-[54px] border transition-all flex items-center justify-between cursor-pointer ${
          isOpen
            ? 'border-[#D81B60] ring-2 ring-[#D81B60]/15'
            : error
            ? 'border-red-500'
            : 'border-gray-200 hover:border-gray-300'
        }`}
      >
        <div className="min-w-0 flex-1">
          {value ? (
            <>
              <span className="block text-[10.5px] text-gray-400 leading-none mb-1">
                {label}
                {required && <span className="text-[#D32F2F]">*</span>}
              </span>
              <span className="block text-[13.5px] font-medium text-gray-900">
                {formatSlashDate(value)}
              </span>
            </>
          ) : (
            <span className="text-[13.5px] text-gray-500">
              {label}
              {required && <span className="text-[#D32F2F]">*</span>}
            </span>
          )}
        </div>

        {value ? (
          <Calendar
            size={18}
            className={isOpen ? 'text-[#D81B60]' : 'text-gray-800'}
          />
        ) : (
          <ChevronDown
            size={18}
            className={`transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-[#D81B60]' : 'text-gray-700'
            }`}
          />
        )}
      </button>

      {helperText && !error && (
        <p className="text-[11px] text-[#F5A623] mt-1 px-1">{helperText}</p>
      )}
      {error && <p className="text-[11px] text-red-500 mt-1 px-1">{error}</p>}

      {isOpen && (
        <div className="absolute left-0 mt-2 w-[310px] sm:w-[330px] bg-white rounded-2xl shadow-[0_14px_34px_rgba(0,0,0,0.12)] border border-gray-100 p-4 z-50">
          <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-gray-100">
            <div className="flex items-center gap-1.5">
              <select
                value={viewMonth}
                onChange={(e) => setViewMonth(Number(e.target.value))}
                className="bg-[#FCEBF3] text-[#D81B60] text-[12.5px] font-bold px-2.5 py-1.5 rounded-lg focus:outline-none cursor-pointer"
              >
                {MONTHS_ID.map((m, idx) => (
                  <option key={m} value={idx} className="bg-white text-gray-900">
                    {m}
                  </option>
                ))}
              </select>

              <select
                value={viewYear}
                onChange={(e) => setViewYear(Number(e.target.value))}
                className="bg-gray-100 text-gray-900 text-[12.5px] font-bold px-2.5 py-1.5 rounded-lg focus:outline-none cursor-pointer"
              >
                {yearsList.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-700 cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={handleNextMonth}
                className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-700 cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 text-center mb-1.5">
            {DAYS_SHORT_ID.map((dayName) => (
              <span
                key={dayName}
                className="text-[11px] font-semibold text-gray-400 py-1"
              >
                {dayName}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-y-1 text-center">
            {Array.from({ length: firstDayWeekday }).map((_, i) => (
              <span key={`empty-${i}`} />
            ))}

            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(
              (day) => {
                const isoCheck = `${viewYear}-${String(viewMonth + 1).padStart(
                  2,
                  '0'
                )}-${String(day).padStart(2, '0')}`;
                const isSelected = value === isoCheck;

                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => handleSelectDay(day)}
                    className={`w-9 h-9 mx-auto rounded-full text-[12.5px] font-medium flex items-center justify-center transition cursor-pointer ${
                      isSelected
                        ? 'bg-[#D81B60] text-white font-bold shadow-xs'
                        : 'text-gray-800 hover:bg-[#FCEBF3] hover:text-[#D81B60]'
                    }`}
                  >
                    {day}
                  </button>
                );
              }
            )}
          </div>

          <div className="flex items-center justify-between pt-3 mt-3 border-t border-gray-100">
            <button
              type="button"
              onClick={() => {
                onChange('');
                setIsOpen(false);
              }}
              className="text-[12px] font-semibold text-gray-500 hover:text-[#D81B60] px-2 py-1 cursor-pointer"
            >
              Hapus
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="bg-[#F5A623] hover:bg-[#e59819] text-white text-[12px] font-semibold px-4 py-1.5 rounded-lg transition cursor-pointer"
            >
              Selesai
            </button>
          </div>
        </div>
      )}
    </div>
  );
}