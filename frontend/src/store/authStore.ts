let _token = localStorage.getItem('token');
let _username = localStorage.getItem('username');
let _role = localStorage.getItem('role');

type Listener = () => void;
const listeners: Listener[] = [];
const notify = () => listeners.forEach((l) => l());

export const authStore = {
  getToken: () => _token,
  getUsername: () => _username,
  getRole: () => _role,
  isAuthenticated: () => !!_token,
  login(token: string, username: string, role: string) {
    _token = token;
    _username = username;
    _role = role;
    localStorage.setItem('token', token);
    localStorage.setItem('username', username);
    localStorage.setItem('role', role);
    notify();
  },
  logout() {
    _token = null;
    _username = null;
    _role = null;
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    notify();
  },
  subscribe(fn: Listener) {
    listeners.push(fn);
    return () => {
      const i = listeners.indexOf(fn);
      if (i > -1) listeners.splice(i, 1);
    };
  },
};
