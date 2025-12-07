import api from "./api";

export const scheduleService = {
  getStudentSchedule: async (studentId) => {
    const response = await api.get(`/schedules/student/${studentId}`);
    return response.data;
  },
};
