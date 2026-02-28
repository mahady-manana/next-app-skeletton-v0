import { useCallback, useEffect, useState } from "react";
import type { UserRecord, UserRole } from "@/types/user";

interface CreateUserInput {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

interface UpdateUserInput {
  name?: string;
  email?: string;
  role?: UserRole;
}

export function useUsers() {
  const [users, setUsers] = useState<UserRecord[]>([]);

  const fetchUsers = useCallback(async () => {
    const response = await fetch("/api/users");
    const result: { success: boolean; data?: { users: UserRecord[] } } =
      await response.json();
    if (response.ok && result.success && result.data?.users) {
      setUsers(result.data.users);
    }
  }, []);

  const createUser = useCallback(async (input: CreateUserInput) => {
    const response = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    const result: { success: boolean; message?: string; data?: { user: UserRecord } } =
      await response.json();
    if (!response.ok || !result.success) {
      return { ok: false, error: result.message };
    }
    if (result.data?.user) {
      setUsers((prev) => [result.data!.user, ...prev]);
    }
    return { ok: true };
  }, []);

  const updateUser = useCallback(async (id: string, input: UpdateUserInput) => {
    const response = await fetch(`/api/users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    const result: { success: boolean; message?: string; data?: { user: UserRecord } } =
      await response.json();
    if (!response.ok || !result.success || !result.data?.user) {
      return { ok: false, error: result.message };
    }
    setUsers((prev) =>
      prev.map((user) => (user.id === id ? result.data!.user : user)),
    );
    return { ok: true };
  }, []);

  const deleteUser = useCallback(async (id: string) => {
    const response = await fetch(`/api/users/${id}`, {
      method: "DELETE",
    });
    const result: { success: boolean; message?: string } =
      await response.json();
    if (!response.ok || !result.success) {
      return { ok: false, error: result.message };
    }
    setUsers((prev) => prev.filter((user) => user.id !== id));
    return { ok: true };
  }, []);

  return { users, fetchUsers, createUser, updateUser, deleteUser };
}

export function useUser(id: string) {
  const [user, setUser] = useState<UserRecord | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const response = await fetch(`/api/users/${id}`);
      const result: { success: boolean; data?: { user: UserRecord } } =
        await response.json();
      if (response.ok && result.success && result.data?.user) {
        setUser(result.data.user);
      }
    };

    if (id) {
      fetchUser();
    }
  }, [id]);

  return { user };
}

export function useCreateUser() {
  const { createUser } = useUsers();
  return createUser;
}

export function useUpdateUser() {
  const { updateUser } = useUsers();
  return updateUser;
}

export function useDeleteUser() {
  const { deleteUser } = useUsers();
  return deleteUser;
}
