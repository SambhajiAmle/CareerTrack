
import api from "./axios";

export const getApplications = async (filters = {}) => {
    const response = await api.get("/applications", {
        params: filters
    });

    return response.data;
};

export const getApplicationById = async (id) => {
    const response = await api.get(`/applications/${id}`);

    return response.data;
};

export const createApplication = async (applicationData) => {
    const response = await api.post(
        "/applications",
        applicationData
    );

    return response.data;
};

export const updateApplication = async (id, applicationData) => {
    const response = await api.put(
        `/applications/${id}`,
        applicationData
    );

    return response.data;
};

export const deleteApplication = async (id) => {
    const response = await api.delete(`/applications/${id}`);

    return response.data;
};

export const getDashboardStats = async () => {
    const response = await api.get("/applications/stats");

    return response.data;
};
