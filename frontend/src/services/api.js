const API = "http://localhost:5000";

export const registerUser = async (data) => {
  return fetch(`${API}/api/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
};

export const loginUser = async (data) => {
  return fetch(`${API}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
};

export const getJobs = async () => {
  return fetch(`${API}/api/jobs`);
};

export const applyJob = async (data, token) => {
  return fetch(`${API}/api/applications`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token
    },
    body: JSON.stringify(data)
  });
};