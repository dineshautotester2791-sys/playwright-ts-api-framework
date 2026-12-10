export const qaEnv = {
  baseURL: 'https://jsonplaceholder.typicode.com',
  authToken: process.env.AUTH_TOKEN || 'your_qa_bearer_token_here',
  timeout: 5000,
};