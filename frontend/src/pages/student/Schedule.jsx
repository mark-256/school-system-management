import { useState, useEffect, useCallback } from "react";
import { scheduleService } from "../../services/scheduleService";
import { useAuth } from "../../hooks/authHooks";
import {
  Calendar,
  Clock,
  MapPin,
  User,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  format,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addWeeks,
  subWeeks,
} from "date-fns";

const StudentSchedule = () => {
  const { user } = useAuth();
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentWeek, setCurrentWeek] = useState(new Date());

  const fetchSchedule = useCallback(async () => {
    try {
      setLoading(true);
      const scheduleData = await scheduleService.getStudentSchedule(user.id);
      setSchedule(scheduleData);
    } catch (error) {
      console.error("Error fetching schedule:", error);
    } finally {
      setLoading(false);
    }
  }, [user.id]);

  useEffect(() => {
    if (user?.id) {
      fetchSchedule();
    }
  }, [user?.id, fetchSchedule]);

  const weekStart = startOfWeek(currentWeek, { weekStartsOn: 0 });
  const weekEnd = endOfWeek(currentWeek, { weekStartsOn: 0 });
  const weekDates = eachDayOfInterval({ start: weekStart, end: weekEnd });

  const daysOfWeek = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];

  const getScheduleForDay = (dayIndex) => {
    const dayName = daysOfWeek[dayIndex];
    return schedule
      .filter(
        (item) => item.day_of_week.toLowerCase() === dayName.toLowerCase()
      )
      .sort(
        (a, b) =>
          new Date(`1970-01-01T${a.start_time}`) -
          new Date(`1970-01-01T${b.start_time}`)
      );
  };

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(":");
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const nextWeek = () => {
    setCurrentWeek(addWeeks(currentWeek, 1));
  };

  const prevWeek = () => {
    setCurrentWeek(subWeeks(currentWeek, 1));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Class Schedule</h1>
        <p className="mt-2 text-gray-600">View your weekly class schedule</p>
      </div>

      <div className="card mb-6">
        <div className="flex items-center justify-between">
          <button
            onClick={prevWeek}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="h-5 w-5 text-gray-600" />
          </button>

          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900">
              Week of {format(weekStart, "MMMM d, yyyy")}
            </h3>
            <p className="text-sm text-gray-600">
              {format(weekStart, "MMM d")} - {format(weekEnd, "MMM d, yyyy")}
            </p>
          </div>

          <button
            onClick={nextWeek}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight className="h-5 w-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow">
        <div className="grid grid-cols-7 border-b border-gray-200">
          {weekDates.map((date, index) => {
            const isToday =
              format(date, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd");
            return (
              <div
                key={index}
                className={`p-4 text-center ${
                  isToday ? "bg-primary-50" : "bg-gray-50"
                }`}
              >
                <div
                  className={`text-sm font-medium ${
                    isToday ? "text-primary-600" : "text-gray-500"
                  }`}
                >
                  {format(date, "EEE")}
                </div>
                <div
                  className={`text-2xl font-semibold mt-1 ${
                    isToday ? "text-primary-600" : "text-gray-900"
                  }`}
                >
                  {format(date, "d")}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {format(date, "MMM")}
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-7 min-h-[500px]">
          {weekDates.map((date, dayIndex) => {
            const daySchedule = getScheduleForDay(dayIndex);
            const isToday =
              format(date, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd");

            return (
              <div
                key={dayIndex}
                className={`border-r border-gray-200 ${
                  dayIndex === 6 ? "border-r-0" : ""
                } ${isToday ? "bg-primary-50/30" : ""}`}
              >
                <div className="p-3 min-h-full">
                  {daySchedule.length === 0 ? (
                    <div className="flex items-center justify-center h-full">
                      <p className="text-sm text-gray-400">No classes</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {daySchedule.map((item, index) => (
                        <div
                          key={index}
                          className="p-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                        >
                          <div className="space-y-2">
                            <div>
                              <h4 className="font-medium text-gray-900 text-sm">
                                {item.class_name || `Class ${item.class_id}`}
                              </h4>
                            </div>

                            <div className="space-y-1">
                              <div className="flex items-center text-xs text-gray-500">
                                <Clock className="h-3 w-3 mr-1" />
                                {formatTime(item.start_time)} -{" "}
                                {formatTime(item.end_time)}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StudentSchedule;
