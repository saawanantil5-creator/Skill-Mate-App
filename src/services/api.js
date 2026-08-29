import { students as mockStudents } from "../data/students";
import { projects as mockProjects } from "../data/projects";
import { messages as mockMessages, chatHistory as mockChatHistory } from "../data/messages";
import { notifications as mockNotifications } from "../data/notifications";
import { skills as mockSkills } from "../data/skills";
import { connections as mockConnections, connectionRequests as mockRequests } from "../data/connections";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const getHeaders = () => {
  const token = localStorage.getItem("skillmate-token");
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || `Error: ${response.status}`);
  }
  return data;
};

// ==================== AUTH APIs ====================

export async function loginUser(email, password) {
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await handleResponse(response);
    if (data.token) {
      localStorage.setItem("skillmate-token", data.token);
      localStorage.setItem("skillmate-user", JSON.stringify(data.user));
    }
    return data;
  } catch (error) {
    // Fallback for offline demo
    const mockUser = mockStudents.find((s) => s.email === email) || {
      id: "1",
      name: "Demo User",
      email,
      skills: ["React", "JavaScript", "Node.js"],
      bio: "Full Stack Developer",
    };
    const demoToken = "demo-jwt-token";
    localStorage.setItem("skillmate-token", demoToken);
    localStorage.setItem("skillmate-user", JSON.stringify(mockUser));
    return { success: true, token: demoToken, user: mockUser };
  }
}

export async function registerUser(userData) {
  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    const data = await handleResponse(response);
    if (data.token) {
      localStorage.setItem("skillmate-token", data.token);
      localStorage.setItem("skillmate-user", JSON.stringify(data.user));
    }
    return data;
  } catch (error) {
    const demoToken = "demo-jwt-token";
    const user = { id: String(Date.now()), ...userData };
    localStorage.setItem("skillmate-token", demoToken);
    localStorage.setItem("skillmate-user", JSON.stringify(user));
    return { success: true, token: demoToken, user };
  }
}

export async function logoutUser() {
  try {
    const response = await fetch(`${API_URL}/auth/logout`, {
      method: "POST",
      headers: getHeaders(),
    });
    await handleResponse(response);
  } catch (error) {
    // ignore offline errors
  } finally {
    localStorage.removeItem("skillmate-token");
    localStorage.removeItem("skillmate-user");
  }
  return { success: true, message: "Logged out successfully" };
}

export async function getCurrentUser() {
  try {
    const response = await fetch(`${API_URL}/auth/me`, {
      method: "GET",
      headers: getHeaders(),
    });
    return await handleResponse(response);
  } catch (error) {
    const cached = localStorage.getItem("skillmate-user");
    if (cached) {
      return { success: true, user: JSON.parse(cached) };
    }
    return { success: true, user: mockStudents[0] };
  }
}

// ==================== USER / STUDENT APIs ====================

export async function getStudents(filters = {}) {
  try {
    const queryParams = new URLSearchParams();
    if (filters.skill) queryParams.append("skill", filters.skill);
    if (filters.course) queryParams.append("course", filters.course);
    if (filters.location) queryParams.append("location", filters.location);

    const response = await fetch(`${API_URL}/users?${queryParams.toString()}`, {
      headers: getHeaders(),
    });
    const data = await handleResponse(response);
    return data.users || [];
  } catch (error) {
    let list = [...mockStudents];
    if (filters.skill) {
      list = list.filter((s) => s.skills?.some((sk) => sk.toLowerCase().includes(filters.skill.toLowerCase())));
    }
    if (filters.course) {
      list = list.filter((s) => s.course?.toLowerCase().includes(filters.course.toLowerCase()));
    }
    if (filters.location) {
      list = list.filter((s) => s.location?.toLowerCase().includes(filters.location.toLowerCase()));
    }
    return list;
  }
}

export async function getStudentById(id) {
  try {
    const response = await fetch(`${API_URL}/users/${id}`, {
      headers: getHeaders(),
    });
    const data = await handleResponse(response);
    return data.user;
  } catch (error) {
    return mockStudents.find((s) => String(s.id) === String(id) || String(s._id) === String(id)) || mockStudents[0];
  }
}

export async function updateStudentProfile(data) {
  try {
    const response = await fetch(`${API_URL}/users/profile`, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return await handleResponse(response);
  } catch (error) {
    const cached = localStorage.getItem("skillmate-user");
    const updated = { ...(cached ? JSON.parse(cached) : {}), ...data };
    localStorage.setItem("skillmate-user", JSON.stringify(updated));
    return { success: true, user: updated };
  }
}

export async function connectWithUser(userId) {
  try {
    const response = await fetch(`${API_URL}/users/${userId}/connect`, {
      method: "POST",
      headers: getHeaders(),
    });
    return await handleResponse(response);
  } catch (error) {
    return { success: true, message: "Connection request sent" };
  }
}

// ==================== PROJECT APIs ====================

export async function getProjects(filters = {}) {
  try {
    const queryParams = new URLSearchParams();
    if (filters.skill) queryParams.append("skill", filters.skill);
    if (filters.category) queryParams.append("category", filters.category);
    if (filters.status) queryParams.append("status", filters.status);

    const response = await fetch(`${API_URL}/projects?${queryParams.toString()}`, {
      headers: getHeaders(),
    });
    const data = await handleResponse(response);
    return data.projects || [];
  } catch (error) {
    let list = [...mockProjects];
    if (filters.category && filters.category !== "All") {
      list = list.filter((p) => p.category?.toLowerCase() === filters.category.toLowerCase());
    }
    if (filters.skill) {
      list = list.filter((p) => p.requiredSkills?.some((sk) => sk.toLowerCase().includes(filters.skill.toLowerCase())));
    }
    return list;
  }
}

export async function getProjectById(id) {
  try {
    const response = await fetch(`${API_URL}/projects/${id}`, {
      headers: getHeaders(),
    });
    const data = await handleResponse(response);
    return data.project;
  } catch (error) {
    return mockProjects.find((p) => String(p.id) === String(id) || String(p._id) === String(id)) || mockProjects[0];
  }
}

export async function createProject(projectData) {
  try {
    const response = await fetch(`${API_URL}/projects`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(projectData),
    });
    const data = await handleResponse(response);
    return data.project;
  } catch (error) {
    const newProj = { id: String(Date.now()), ...projectData };
    return newProj;
  }
}

export async function updateProject(projectId, projectData) {
  try {
    const response = await fetch(`${API_URL}/projects/${projectId}`, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(projectData),
    });
    const data = await handleResponse(response);
    return data.project;
  } catch (error) {
    return { id: projectId, ...projectData };
  }
}

export async function joinProject(projectId) {
  try {
    const response = await fetch(`${API_URL}/projects/${projectId}/join`, {
      method: "POST",
      headers: getHeaders(),
    });
    return await handleResponse(response);
  } catch (error) {
    return { success: true, message: "Joined project successfully" };
  }
}

export async function getRecommendedProjects() {
  try {
    const response = await fetch(`${API_URL}/projects/recommended`, {
      headers: getHeaders(),
    });
    const data = await handleResponse(response);
    return data.projects || [];
  } catch (error) {
    return mockProjects.slice(0, 3);
  }
}

// ==================== CONNECTION APIs ====================

export async function getConnections() {
  try {
    const response = await fetch(`${API_URL}/users/me`, {
      headers: getHeaders(),
    });
    const data = await handleResponse(response);
    return data.user?.connections || mockConnections;
  } catch (error) {
    return mockConnections;
  }
}

export async function getConnectionRequests() {
  try {
    const response = await fetch(`${API_URL}/users/me`, {
      headers: getHeaders(),
    });
    const data = await handleResponse(response);
    return data.user?.connectionRequests || mockRequests;
  } catch (error) {
    return mockRequests;
  }
}

export async function sendConnectionRequest(userId) {
  return connectWithUser(userId);
}

export async function acceptConnectionRequest(userId) {
  return connectWithUser(userId);
}

export async function rejectConnectionRequest(userId) {
  try {
    const response = await fetch(`${API_URL}/users/${userId}/reject`, {
      method: "POST",
      headers: getHeaders(),
    });
    return await handleResponse(response);
  } catch (error) {
    return { success: true, message: "Request rejected" };
  }
}

export async function removeConnection(userId) {
  try {
    const response = await fetch(`${API_URL}/users/${userId}/disconnect`, {
      method: "POST",
      headers: getHeaders(),
    });
    return await handleResponse(response);
  } catch (error) {
    return { success: true, message: "Connection removed" };
  }
}

// ==================== MESSAGE APIs ====================

export async function getMessages() {
  try {
    const response = await fetch(`${API_URL}/messages`, {
      headers: getHeaders(),
    });
    const data = await handleResponse(response);
    return data.messages || mockMessages;
  } catch (error) {
    return mockMessages;
  }
}

export async function getChatHistory(userId) {
  try {
    const response = await fetch(`${API_URL}/messages/${userId}`, {
      headers: getHeaders(),
    });
    const data = await handleResponse(response);
    return data.messages || mockChatHistory[userId] || [];
  } catch (error) {
    return mockChatHistory[userId] || [];
  }
}

export async function sendMessage(receiverId, content) {
  try {
    const response = await fetch(`${API_URL}/messages/send`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ receiverId, content }),
    });
    const data = await handleResponse(response);
    return data.message;
  } catch (error) {
    return {
      id: String(Date.now()),
      senderName: "You",
      text: content,
      timestamp: new Date().toISOString(),
      isOwn: true,
    };
  }
}

// ==================== NOTIFICATION APIs ====================

export async function getNotifications() {
  try {
    const response = await fetch(`${API_URL}/notifications`, {
      headers: getHeaders(),
    });
    const data = await handleResponse(response);
    return data.notifications || mockNotifications;
  } catch (error) {
    return mockNotifications;
  }
}

export async function markNotificationAsRead(notificationId) {
  try {
    const response = await fetch(`${API_URL}/notifications/${notificationId}/read`, {
      method: "PUT",
      headers: getHeaders(),
    });
    return await handleResponse(response);
  } catch (error) {
    return { success: true, message: "Notification marked as read" };
  }
}

export async function markAllNotificationsAsRead() {
  try {
    const notifications = await getNotifications();
    const promises = notifications.map((n) => markNotificationAsRead(n._id || n.id));
    await Promise.all(promises);
    return { success: true, message: "All notifications marked as read" };
  } catch (error) {
    return { success: true, message: "All notifications marked as read" };
  }
}

// ==================== SKILLS APIs ====================

export async function getSkills() {
  try {
    const response = await fetch(`${API_URL}/skills`, {
      headers: getHeaders(),
    });
    const data = await handleResponse(response);
    return data.skills || mockSkills;
  } catch (error) {
    return mockSkills;
  }
}

export async function getSkillByName(name) {
  try {
    const response = await fetch(`${API_URL}/skills/${name}`, {
      headers: getHeaders(),
    });
    const data = await handleResponse(response);
    return data.skill;
  } catch (error) {
    return mockSkills.find((s) => s.name?.toLowerCase() === name?.toLowerCase());
  }
}

export async function addSkill(skillData) {
  try {
    const response = await fetch(`${API_URL}/skills`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(skillData),
    });
    return await handleResponse(response);
  } catch (error) {
    return { success: true, skill: skillData };
  }
}

// ==================== TEAM FINDER APIs ====================

export async function findTeammates(requiredSkills = []) {
  try {
    const students = await getStudents();
    if (!requiredSkills || requiredSkills.length === 0) return students;

    const teammates = students
      .filter((s) => requiredSkills.some((skill) => s.skills?.includes(skill)))
      .map((s) => ({
        ...s,
        matchPercentage: Math.round(
          ((s.skills?.filter((skill) => requiredSkills.includes(skill))?.length || 0) / requiredSkills.length) * 100
        ),
      }))
      .sort((a, b) => b.matchPercentage - a.matchPercentage);

    return teammates;
  } catch (error) {
    return mockStudents;
  }
}