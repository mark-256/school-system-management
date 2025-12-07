import api from "./api";

export const attendanceService = {
  getAttendance: async (params = {}) => {
    const response = await api.get("/attendance", { params });
    return response.data;
  },

  createAttendance: async (attendanceData) => {
    const response = await api.post("/attendance", attendanceData);
    return response.data;
  },
};
