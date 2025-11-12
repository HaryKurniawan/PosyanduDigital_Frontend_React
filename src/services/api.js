import mockData from './mockData';

const BASE_API_URL = 'https://api.example.com/v1';

// Simulasi delay API
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const api = {
  // Auth endpoints
  login: async (email, password) => {
    await delay(500);
    const user = mockData.users.find(u => u.email === email && u.password === password);
    if (user) {
      return { 
        success: true, 
        data: user, 
        token: 'mock-token-' + user.id 
      };
    }
    throw new Error('Email atau password salah');
  },
  
  loginAdmin: async (email, password) => {
    await delay(500);
    const admin = mockData.admins.find(a => a.email === email && a.password === password);
    if (admin) {
      return { 
        success: true, 
        data: admin, 
        token: 'mock-admin-token-' + admin.id 
      };
    }
    throw new Error('Email atau password salah');
  },
  
  register: async (userData) => {
    await delay(500);
    const newUser = {
      id: mockData.users.length + 1,
      ...userData,
      role: 'user'
    };
    mockData.users.push(newUser);
    return { success: true, data: newUser };
  },
  
  resetPassword: async (email) => {
    await delay(1000);
    return { success: true, message: 'Link reset password telah dikirim' };
  },
  
  // Child data endpoints
  saveChildData: async (userId, childData) => {
    await delay(500);
    const newChildData = {
      id: mockData.childrenData.length + 1,
      userId,
      ...childData
    };
    mockData.childrenData.push(newChildData);
    return { success: true, data: newChildData };
  },
  
  getChildData: async (userId) => {
    await delay(300);
    const data = mockData.childrenData.filter(c => c.userId === userId);
    return { success: true, data };
  },
  
  // Other endpoints
  getNotifications: async () => {
    await delay(300);
    return { success: true, data: mockData.notifications };
  },
  
  getGrowthData: async () => {
    await delay(300);
    return { success: true, data: mockData.growthData };
  },
  
  getArticles: async () => {
    await delay(300);
    return { success: true, data: mockData.articles };
  },
  
  getSchedules: async () => {
    await delay(300);
    return { success: true, data: mockData.schedules };
  },
  
  getCustomers: async () => {
    await delay(300);
    return { success: true, data: mockData.customers };
  }
};

export default api;