export const Endpoints = {
  USERS: '/users',
  USER_BY_ID: (id: number) => `/users/${id}`,
  AUTH_LOGIN: '/auth/login',
} as const;