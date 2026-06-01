const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8003/api/v1").replace(/\/$/, "");

async function request(path) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      Accept: "application/json"
    }
  });

  if (!response.ok) {
    let message = "接口请求失败";
    try {
      const payload = await response.json();
      message = payload.detail || payload.message || message;
    } catch (error) {
      message = `${message}（${response.status}）`;
    }
    throw new Error(message);
  }

  return response.json();
}

export function fetchCourseHome() {
  return request("/public/course/home");
}

export function fetchLessonDetail(lessonId) {
  return request(`/public/lessons/${encodeURIComponent(lessonId)}`);
}

export function getApiBaseUrl() {
  return API_BASE_URL;
}
