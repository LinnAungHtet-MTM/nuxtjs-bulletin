export interface LoginResponse {
  data: {
    access_token: string;
  };
  message: string;
  success: boolean;
}

export interface RefreshTokenResponse {
  access_token: string;
  message: string;
  success: boolean;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: boolean;
  phone: string | null;
  dob: string | null;
  address: string | null;
  profile_path: string | null;
  lock_flg: boolean;
  lock_count: number;
  last_lock_at: string | null;
  last_login_at: string | null;
  create_user_id: number | null;
  created_user: string | null;
  created_at: string;
  updated_user_id: number | null;
  updated_user: string | null;
  updated_at: string;
  deleted_user_id: number | null;
  deleted_at: string | null;
}

export interface UserResponse {
  data: User;
  success: boolean;
}

export interface CreateUserResponse extends UserResponse {
  message: string;
}

export interface ApiResponse {
  message: string;
  success: boolean;
}

export interface Post {
  id: number;
  title: string;
  description: string;
  status: boolean;
  create_user_id: number | null;
  created_user: string | null;
  created_at: string;
  updated_user_id: number | null;
  updated_user: string | null;
  updated_at: string;
  deleted_user_id: number | null;
  deleted_at: string | null;
}

export interface PostResponse {
  data: Post;
  success: boolean;
}

export interface CreatePostResponse extends PostResponse {
  message: string;
}

export interface PostCSVResponse {
  count: number;
  message: string;
  success: boolean;
}
