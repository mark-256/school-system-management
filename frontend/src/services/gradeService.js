import api from "./api";

export const gradeService = {
  getGrades: async (params = {}) => {
    const response = await api.get("/grades", { params });
    return response.data;
  },

  createGrade: async (gradeData) => {
    const response = await api.post("/grades", gradeData);
    return response.data;
  },
};
