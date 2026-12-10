export const devEnv = {
  baseURL: 'https://jsonplaceholder.typicode.com',
  authToken: process.env.AUTH_TOKEN || 'your_dev_bearer_token_here',
  timeout: 5000,
};