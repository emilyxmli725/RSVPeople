{/*
  Authors: 
  Emily: everything....
  Evelyn: slight modifications to align with frontend input
*/}

import { useCallback, useEffect, useState } from "react";
import axios from "axios";

// Emily Li 261230570
// created the useUsers hook to manage user-related operations, including fetching, updating, and deleting users, as well as handling authentication (signup and login).
// created as example for other hooks to follow 
export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  dateCreated?: string;
}

export interface SignupInput {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface UpdateUserInput {
  email?: string;
  firstName?: string;
  lastName?: string;
  password?: string;
}

function getErrorMessage(err: unknown, fallback: string): string {
  if (axios.isAxiosError(err)) {
    return err.response?.data?.message || err.message || fallback;
  }
  return err instanceof Error ? err.message : fallback;
}

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get<User[]>("/api/users");
      setUsers(data);
      return data;
    } catch (err) {
      const msg = getErrorMessage(err, "Failed to fetch users");
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  const getUserById = useCallback(async (id: number): Promise<User> => {
    const { data } = await axios.get<User>(`/api/users/${id}`);
    return data;
  }, []);

  const updateUser = useCallback(async (id: number, input: UpdateUserInput): Promise<User> => {
    try {
      const { data } = await axios.put<User>(`/api/users/${id}`, input);
      setUsers((prev) => prev.map((u) => (u.id === id ? data : u)));
      return data;
    } catch (err) {
      throw new Error(getErrorMessage(err, "Failed to update user"));
    }
  }, []);

  const deleteUser = useCallback(async (id: number): Promise<void> => {
    try {
      await axios.delete(`/api/users/${id}`);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      throw new Error(getErrorMessage(err, "Failed to delete user"));
    }
  }, []);

  useEffect(() => {
    fetchUsers().catch(() => {});
  }, [fetchUsers]);

  return { users, loading, error, fetchUsers, getUserById, updateUser, deleteUser };
}

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signup = useCallback(async (input: SignupInput): Promise<User> => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.post<User>("/api/auth/signup", input);
      return data;
    } catch (err) {
      const msg = getErrorMessage(err, "Signup failed");
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (input: LoginInput): Promise<User> => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.post<User>("/api/auth/login", input);
      return data;
    } catch (err) {
      const msg = getErrorMessage(err, "Login failed");
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  return { signup, login, loading, error };
}
