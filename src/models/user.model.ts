export interface UserRequest {
  name: string;
  username: string;
  email: string;
}

export interface UserResponse extends UserRequest {
  id: number;
}