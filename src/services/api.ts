import { User } from '../types';

const MOCK_API_URL =
  import.meta.env.VITE_MOCK_API_URL ||
  'https://api.npoint.io/1db5ea4ae1ce36690396';

async function apiFetch<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`API error ${response.status}: ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}

export interface UsersApiResponse {
  users: User[];
}


export async function fetchUsers(): Promise<User[]> {
  const data = await apiFetch<UsersApiResponse>(MOCK_API_URL);
  return data.users;
}


export async function fetchUserById(id: string): Promise<User | undefined> {
  const users = await fetchUsers();
  return users.find((u) => u.id === id);
}
