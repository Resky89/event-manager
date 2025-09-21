"use client";

import React, { useState } from "react";
import Link from "next/link";
import { formatDate } from "@/utils/formatDate";
import { getStatusColor } from "@/utils/formatText";
import { Event } from "@/data/events";

interface CalendarProps {
  events: Event[];
  month?: number;
  year?: number;
}

export default function Calendar({
  events,
  month: initialMonth,
  year: initialYear,
}: CalendarProps) {
  const today = new Date();
  const [month, setMonth] = useState(initialMonth || today.getMonth());
  const [year, setYear] = useState(initialYear || today.getFullYear());

  // Get first day of the month
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();

  // Get day of week of first day (0 = Sunday, 6 = Saturday)
  const firstDayOfWeek = firstDayOfMonth.getDay();

  // Calculate days from previous month to show
  const prevMonthDays = firstDayOfWeek;

  // Calculate days from next month to show to complete the grid
  const totalCells = Math.ceil((daysInMonth + prevMonthDays) / 7) * 7;
  const nextMonthDays = totalCells - (daysInMonth + prevMonthDays);

  // Get days from previous month
  const prevMonth = month === 0 ? 11 : month - 1;
  const prevMonthYear = month === 0 ? year - 1 : year;
  const daysInPrevMonth = new Date(prevMonthYear, prevMonth + 1, 0).getDate();

  // Get month name
  const monthNames = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  // Navigate to previous month
  const goToPrevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  // Navigate to next month
  const goToNextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  // Get events for a specific day
  const getEventsForDay = (day: number, currentMonth: boolean) => {
    if (!currentMonth) return [];

    const date = new Date(year, month, day);

    return events.filter((event) => {
      const startDate = new Date(event.startDate);
      const endDate = new Date(event.endDate);

      // Check if the day falls within the event's date range
      return (
        date >= new Date(startDate.setHours(0, 0, 0, 0)) &&
        date <= new Date(endDate.setHours(23, 59, 59, 999))
      );
    });
  };

  // Generate calendar days
  const generateCalendarDays = () => {
    const days = [];

    // Previous month days
    for (
      let i = daysInPrevMonth - prevMonthDays + 1;
      i <= daysInPrevMonth;
      i++
    ) {
      days.push({ day: i, currentMonth: false, events: [] });
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const dayEvents = getEventsForDay(i, true);
      days.push({ day: i, currentMonth: true, events: dayEvents });
    }

    // Next month days
    for (let i = 1; i <= nextMonthDays; i++) {
      days.push({ day: i, currentMonth: false, events: [] });
    }

    return days;
  };

  const calendarDays = generateCalendarDays();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
      <div className="p-4 flex items-center justify-between border-b dark:border-gray-700">
        <h2 className="text-xl font-semibold dark:text-white">
          {monthNames[month]} {year}
        </h2>
        <div className="flex space-x-2">
          <button
            onClick={goToPrevMonth}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-gray-300"
          >
            <i className="fas fa-chevron-left"></i>
          </button>
          <button
            onClick={() => {
              setMonth(today.getMonth());
              setYear(today.getFullYear());
            }}
            className="px-3 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-sm dark:text-gray-300"
          >
            Hari Ini
          </button>
          <button
            onClick={goToNextMonth}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-gray-300"
          >
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 border-b dark:border-gray-700">
        {["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map((day, index) => (
          <div
            key={index}
            className="p-2 text-center text-sm font-medium text-gray-500 dark:text-gray-400"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 h-[600px]">
        {calendarDays.map((day, index) => {
          const isToday =
            day.currentMonth &&
            today.getDate() === day.day &&
            today.getMonth() === month &&
            today.getFullYear() === year;

          return (
            <div
              key={index}
              className={`border-r border-b dark:border-gray-700 p-1 ${
                day.currentMonth ? "bg-white dark:bg-gray-800" : "bg-gray-50 dark:bg-gray-900 text-gray-400 dark:text-gray-500"
              } ${isToday ? "bg-blue-50 dark:bg-blue-900/30" : ""}`}
            >
              <div
                className={`text-right mb-1 ${
                  isToday ? "font-bold text-blue-600 dark:text-blue-400" : "dark:text-gray-300"
                }`}
              >
                {day.day}
              </div>

              <div className="space-y-1 overflow-y-auto max-h-[80px]">
                {day.events.slice(0, 3).map((event, eventIndex) => (
                  <Link
                    key={eventIndex}
                    href={`/events/detail/${event.id}`}
                    className={`block text-xs p-1 rounded truncate ${getStatusColor(
                      event.status
                    )}`}
                  >
                    {event.title}
                  </Link>
                ))}

                {day.events.length > 3 && (
                  <div className="text-xs text-gray-500 dark:text-gray-400 p-1">
                    +{day.events.length - 3} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
