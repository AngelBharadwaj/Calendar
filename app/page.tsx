"use client";

import { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

export default function Home() {
  const [range, setRange] = useState<[Date | null, Date | null]>([null, null]);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("notes");
    if (saved) setNotes(saved);
  }, []);

  const handleDateClick = (date: Date) => {
    if (!range[0] || range[1]) {
      setRange([date, null]);
    } else {
      setRange(date < range[0] ? [date, range[0]] : [range[0], date]);
    }
  };

  const tileClassName = ({ date }: { date: Date }) => {
    const today = new Date();

    const isSameDay = (d1: Date, d2: Date) =>
      d1.toDateString() === d2.toDateString();

    let classes = "text-center text-sm";

    // START DATE
    if (range[0] && isSameDay(date, range[0])) {
      return classes + " bg-blue-700 text-white font-semibold";
    }

    // END DATE
    if (range[1] && isSameDay(date, range[1])) {
      return classes + " bg-blue-500 text-white font-semibold";
    }

    // BETWEEN RANGE
    if (range[0] && range[1] && date > range[0] && date < range[1]) {
      return classes + " bg-blue-100";
    }

    // TODAY
    if (isSameDay(date, today)) {
      return classes + " border-2 border-blue-500 font-semibold";
    }

    return classes;
  };

  return (
    <div className="min-h-screen bg-gray-200 flex justify-center items-center p-4">

      {/* CALENDAR SHEET */}
      <div className="bg-white w-full max-w-md rounded-md shadow-[0_20px_60px_rgba(0,0,0,0.25)] relative">

        {/* HANGER */}
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-6 h-6 bg-gray-400 rounded-full shadow-md"></div>

        {/* SPIRAL */}
        <div className="flex justify-center gap-1 py-2">
          {Array.from({ length: 14 }).map((_, i) => (
            <div
              key={i}
              className="w-[6px] h-[12px] border-2 border-gray-500 rounded-full"
            ></div>
          ))}
        </div>

        {/* IMAGE */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            className="w-full h-56 object-cover"
          />

          {/* DIAGONAL */}
          <div className="absolute bottom-0 left-0 w-full h-20 bg-blue-500 clip-path-diagonal"></div>

          {/* MONTH */}
          <div className="absolute bottom-4 right-5 text-white font-bold text-lg">
            {new Date().toLocaleString("default", {
              month: "long",
              year: "numeric",
            })}
          </div>
        </div>

        {/* LOWER SECTION */}
        <div className="flex flex-col md:flex-row p-4 gap-4">

          {/* NOTES */}
          <div className="md:w-1/3">
            <h2 className="font-semibold text-sm mb-2">Notes</h2>

            <textarea
              className="w-full h-36 bg-transparent outline-none resize-none text-sm leading-6"
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                localStorage.setItem("notes", e.target.value);
              }}
              style={{
                backgroundImage:
                  "linear-gradient(black 1px, transparent 1px)",
                backgroundSize: "100% 24px",
              }}
            />
          </div>

          {/* CALENDAR */}
          <div className="md:w-2/3 rounded-md p-2 bg-white shadow-sm">
            <Calendar
              onClickDay={handleDateClick}
              tileClassName={tileClassName}
              locale="en-GB"
            />

            {/* START / END TEXT */}
            {range[0] && (
              <p className="text-xs mt-2 text-gray-600">
                Start: {range[0].toDateString()}
                {range[1] && ` | End: ${range[1].toDateString()}`}
              </p>
            )}

            {/* CLEAR BUTTON */}
          </div>

        </div>
      </div>
    </div>
  );
}