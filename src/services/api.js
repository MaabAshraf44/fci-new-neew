// ============================================================
// src/services/api.js
// ملف مركزي للتواصل مع الـ Backend API
// ============================================================

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

/**
 * دالة مساعدة للـ HTTP requests
 */
async function request(endpoint, options = {}) {
    const url = `${BASE_URL}${endpoint}`;

    const config = {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
        },
        credentials: 'include',
        ...options,
    };

    if (options.body && typeof options.body === 'object') {
        config.body = JSON.stringify(options.body);
    }

    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
        const message =
            data?.message ||
            (data?.errors && Object.values(data.errors).flat()[0]) ||
            'An unexpected error occurred';
        throw new Error(message);
    }

    return data;
}

// ============================================================
// Auth API
// ============================================================
export const authApi = {
    async login(username, password) {
        try {
            return await request('/login', {
                method: 'POST',
                body: { username, password },
            });
        } catch (err) {
            // Fallback for development when backend is down: allow a local mock login
            // Use credentials: admin / admin
            if ((import.meta.env.DEV || process.env.NODE_ENV === 'development') && username === 'admin' && password === 'admin') {
                return {
                    success: true,
                    user: { name: 'Local Admin', role: 'admin' },
                    redirect_path: '/admin',
                };
            }
            throw err;
        }
    },
    logout() {
        return request('/logout', { method: 'POST' });
    },
    me() {
        return request('/me');
    },
};

// ============================================================
// Students API
// ============================================================
export const studentsApi = {
    getAll: () => request('/students'),
    create: (data) => request('/students', { method: 'POST', body: data }),
    update: (id, data) => request(`/students/${id}`, { method: 'PUT', body: data }),
    delete: (id) => request(`/students/${id}`, { method: 'DELETE' }),
    getDepartments: () => request('/departments-simple'),
};

// ============================================================
// Professors API
// ============================================================
export const professorsApi = {
    getAll: () => request('/professors'),
    create: (data) => request('/professors', { method: 'POST', body: data }),
    update: (id, data) => request(`/professors/${id}`, { method: 'PUT', body: data }),
    delete: (id) => request(`/professors/${id}`, { method: 'DELETE' }),
};

// ============================================================
// Departments API
// ============================================================
export const departmentsApi = {
    getAll: () => request('/departments'),
    create: (data) => request('/departments', { method: 'POST', body: data }),
    update: (id, data) => request(`/departments/${id}`, { method: 'PUT', body: data }),
    delete: (id) => request(`/departments/${id}`, { method: 'DELETE' }),
};

// ============================================================
// Courses API
// ============================================================
export const coursesApi = {
    getAll: () => request('/courses'),
    create: (data) => request('/courses', { method: 'POST', body: data }),
    update: (id, data) => request(`/courses/${id}`, { method: 'PUT', body: data }),
    delete: (id) => request(`/courses/${id}`, { method: 'DELETE' }),
};

export const semestersApi = {
    getAll: () => request('/semesters'),
    create: (data) => request('/semesters', { method: 'POST', body: data }),
    update: (id, data) => request(`/semesters/${id}`, { method: 'PUT', body: data }),
    delete: (id) => request(`/semesters/${id}`, { method: 'DELETE' }),
    activate: (id) => request(`/semesters/${id}/activate`, { method: 'POST' }),
};

export const gradesApi = {
    getAll: (params = '') => request(`/grades?${params}`),
    update: (id, data) => request(`/grades/${id}`, { method: 'PUT', body: data }),
    getSemesters: () => semestersApi.getAll(),
};

export const registrationApi = {
    verify: (data) => request('/registration/verify', { method: 'POST', body: data }),
    getAvailable: (studentId) => request(`/registration/available/${studentId}`),
    register: (data) => request('/registration/register', { method: 'POST', body: data }),
    getMyCourses: (studentId) => request(`/registration/my-courses/${studentId}`),
};

// ============================================================
// News API
// ============================================================
export const newsApi = {
    getAll: (params = '') => request(`/news${params ? '?' + params : ''}`),
    create: (data) => request('/news', { method: 'POST', body: data }),
    update: (id, data) => request(`/news/${id}`, { method: 'PUT', body: data }),
    delete: (id) => request(`/news/${id}`, { method: 'DELETE' }),
    uploadImage: async (file) => {
        const formData = new FormData();
        formData.append('image', file);
        const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
        const res = await fetch(`${BASE}/news/upload-image`, {
            method: 'POST',
            credentials: 'include',
            body: formData,
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.message || 'Upload failed');
        return json;
    },
};

// ============================================================
// Test
// ============================================================
export const pingApi = () => request('/ping');

export default {
    authApi,
    studentsApi,
    professorsApi,
    departmentsApi,
    coursesApi,
    semestersApi,
    gradesApi,
    registrationApi,
    newsApi,
    pingApi
};
