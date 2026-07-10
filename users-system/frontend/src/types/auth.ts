export interface AuthUser {
    id: string;
    email: string;
    full_name: string;
    role: "admin" | "user";
  }
  
  export interface LoginResponse {
    data: {
      token: string;
      user: AuthUser;
    };
  }
  