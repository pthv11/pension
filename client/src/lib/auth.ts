import { User } from "@shared/schema";

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

class AuthManager {
  private listeners: Array<(state: AuthState) => void> = [];
  private state: AuthState = {
    user: null,
    token: localStorage.getItem("auth_token"),
    isAuthenticated: false,
  };

  constructor() {
    this.initializeAuth();
  }

  private async initializeAuth() {
    const token = this.state.token;
    if (token) {
      try {
        const response = await fetch("/api/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          this.setState({
            user: data.user,
            token,
            isAuthenticated: true,
          });
        } else {
          this.logout();
        }
      } catch (error) {
        console.error("Auth initialization error:", error);
        this.logout();
      }
    }
  }

  private setState(newState: Partial<AuthState>) {
    this.state = { ...this.state, ...newState };
    this.notifyListeners();
  }

  private notifyListeners() {
    this.listeners.forEach((listener) => listener(this.state));
  }

  subscribe(listener: (state: AuthState) => void) {
    this.listeners.push(listener);
    listener(this.state); // Immediately call with current state
    
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  getState() {
    return this.state;
  }

  async login(email: string, password: string) {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Ошибка входа");
    }

    localStorage.setItem("auth_token", data.token);
    this.setState({
      user: data.user,
      token: data.token,
      isAuthenticated: true,
    });

    return data;
  }

  async register(userData: {
    email: string;
    password: string;
    confirmPassword: string;
    firstName: string;
    lastName: string;
  }) {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Ошибка регистрации");
    }

    localStorage.setItem("auth_token", data.token);
    this.setState({
      user: data.user,
      token: data.token,
      isAuthenticated: true,
    });

    return data;
  }

  logout() {
    localStorage.removeItem("auth_token");
    this.setState({
      user: null,
      token: null,
      isAuthenticated: false,
    });
  }

  getAuthHeaders() {
    return this.state.token
      ? { Authorization: `Bearer ${this.state.token}` }
      : {};
  }
}

export const authManager = new AuthManager();
