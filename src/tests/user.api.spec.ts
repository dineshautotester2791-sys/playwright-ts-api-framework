import { test, expect } from '../fixtures/api.fixture';
import { Endpoints } from '../constants/endpoints';
import { UserRequest, UserResponse } from '../models/user.model';
import { validateSchema } from '../utils/schemaValidator';
import userSchema from '../schemas/user.schema.json';

test.describe('User Management API', () => {
  test('POST - Create a new user and verify response payload', async ({ apiContext }) => {
    const payload: UserRequest = {
      name: 'Arjun Sharma',
      username: 'arjun_s',
      email: 'arjun@example.com',
    };

    const response = await apiContext.post(Endpoints.USERS, { data: payload });
    expect(response.status()).toBe(201);

    const body: UserResponse = await response.json();
    expect(body.id).toBeDefined();
    expect(body.name).toBe(payload.name);
    expect(body.email).toBe(payload.email);
  });

  test('GET - Fetch user by ID and validate JSON schema', async ({ apiContext }) => {
    const response = await apiContext.get(Endpoints.USER_BY_ID(1));
    expect(response.status()).toBe(200);

    const body: UserResponse = await response.json();
    expect(body.id).toBe(1);
    validateSchema(userSchema, body);
  });

  test('PUT - Update an existing user', async ({ apiContext }) => {
    const updatePayload: UserRequest = {
      name: 'Arjun Updated',
      username: 'arjun_s',
      email: 'arjun.new@example.com',
    };

    const response = await apiContext.put(Endpoints.USER_BY_ID(1), { data: updatePayload });
    expect(response.status()).toBe(200);

    const body: UserResponse = await response.json();
    expect(body.name).toBe('Arjun Updated');
  });

  test('GET - Verify 404 for non-existent user', async ({ apiContext }) => {
    const response = await apiContext.get(Endpoints.USER_BY_ID(99999));
    expect(response.status()).toBe(404);
  });
});