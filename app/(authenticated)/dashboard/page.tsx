"use client";

import { useEffect, useMemo, useState } from "react";
import { CreditCard, LineChart, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Modal } from "@/components/ui/modal";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAuth } from "@/hooks/use-auth";
import { useUsers } from "@/hooks/use-users";
import { usePayments } from "@/hooks/use-payments";
import { useSubscription } from "@/hooks/use-subscription";
import type { UserRole } from "@/types/user";

export default function DashboardPage() {
  const { user } = useAuth();
  const { users, fetchUsers, createUser, updateUser, deleteUser } = useUsers();
  const { payments, fetchPayments } = usePayments();
  const { subscription, fetchSubscription } = useSubscription();

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    password: "",
    role: "user" as UserRole,
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [editingUser, setEditingUser] = useState<{
    id: string;
    name: string;
    email: string;
    role: UserRole;
  } | null>(null);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    role: "user" as UserRole,
  });
  const [editError, setEditError] = useState<string | null>(null);

  useEffect(() => {
    fetchUsers();
    fetchPayments();
    fetchSubscription();
  }, [fetchUsers, fetchPayments, fetchSubscription]);

  const isAdmin = user?.role === "admin";

  const totalPayments = useMemo(() => {
    return payments.reduce((sum, payment) => sum + payment.amount, 0);
  }, [payments]);

  const handleCreateUser = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    const result = await createUser(formState);
    if (!result.ok) {
      setFormError(result.error || "Unable to create user.");
      return;
    }
    setFormState({ name: "", email: "", password: "", role: "user" });
  };

  const handleOpenEdit = (targetUser: {
    id: string;
    name: string;
    email: string;
    role: UserRole;
  }) => {
    setEditError(null);
    setEditingUser(targetUser);
    setEditForm({
      name: targetUser.name,
      email: targetUser.email,
      role: targetUser.role,
    });
  };

  const handleUpdateUser = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editingUser) return;
    setEditError(null);
    const result = await updateUser(editingUser.id, editForm);
    if (!result.ok) {
      setEditError(result.error || "Unable to update user.");
      return;
    }
    setEditingUser(null);
  };

  return (
    <div className="space-y-8 text-slate-100">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
          Dashboard
        </p>
        <h1 className="mt-2 text-3xl font-semibold">Welcome, {user?.name || "there"}.</h1>
        <p className="mt-2 text-sm text-slate-300">
          Track your subscription, payments, and team from one place.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="border-white/10 bg-slate-900/60 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Users className="size-4" /> Users
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            {users.length}
          </CardContent>
        </Card>
        <Card className="border-white/10 bg-slate-900/60 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <CreditCard className="size-4" /> Subscription
            </CardTitle>
          </CardHeader>
          <CardContent className="text-lg font-semibold">
            {subscription?.status || "No active plan"}
          </CardContent>
        </Card>
        <Card className="border-white/10 bg-slate-900/60 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <LineChart className="size-4" /> Payments
            </CardTitle>
          </CardHeader>
          <CardContent className="text-lg font-semibold">
            ${(totalPayments / 100).toFixed(2)}
          </CardContent>
        </Card>
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">User management</h2>
          {!isAdmin ? (
            <p className="text-xs text-slate-400">
              Admin access required to add new users.
            </p>
          ) : null}
        </div>

        {isAdmin ? (
          <form onSubmit={handleCreateUser} className="grid gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-4 lg:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-slate-200">
                Name
              </Label>
              <Input
                id="name"
                value={formState.name}
                onChange={(event) =>
                  setFormState((prev) => ({ ...prev, name: event.target.value }))
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-200">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={formState.email}
                onChange={(event) =>
                  setFormState((prev) => ({ ...prev, email: event.target.value }))
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-200">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={formState.password}
                onChange={(event) =>
                  setFormState((prev) => ({ ...prev, password: event.target.value }))
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role" className="text-slate-200">
                Role
              </Label>
              <select
                id="role"
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground"
                value={formState.role}
                onChange={(event) =>
                  setFormState((prev) => ({
                    ...prev,
                    role: event.target.value as UserRole,
                  }))
                }
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            {formError ? (
              <p className="col-span-full rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {formError}
              </p>
            ) : null}
            <div className="col-span-full flex justify-end">
              <Button type="submit">Create user</Button>
            </div>
          </form>
        ) : null}

        <div className="rounded-2xl border border-white/10 bg-slate-900/60">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-slate-300">Name</TableHead>
                <TableHead className="text-slate-300">Email</TableHead>
                <TableHead className="text-slate-300">Role</TableHead>
                <TableHead className="text-right text-slate-300">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium text-white">{row.name}</TableCell>
                  <TableCell className="text-slate-300">{row.email}</TableCell>
                  <TableCell className="text-slate-300">{row.role}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-slate-200"
                      disabled={!isAdmin}
                      onClick={() => handleOpenEdit(row)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-slate-200"
                      disabled={!isAdmin || row.id === user?.id}
                      onClick={() => deleteUser(row.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <Modal
        open={Boolean(editingUser)}
        onOpenChange={(open) => {
          if (!open) setEditingUser(null);
        }}
        title="Edit user"
        description="Update name, email, or role."
      >
        <form onSubmit={handleUpdateUser} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="edit-name">Name</Label>
            <Input
              id="edit-name"
              value={editForm.name}
              onChange={(event) =>
                setEditForm((prev) => ({ ...prev, name: event.target.value }))
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-email">Email</Label>
            <Input
              id="edit-email"
              type="email"
              value={editForm.email}
              onChange={(event) =>
                setEditForm((prev) => ({ ...prev, email: event.target.value }))
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-role">Role</Label>
            <select
              id="edit-role"
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground"
              value={editForm.role}
              onChange={(event) =>
                setEditForm((prev) => ({
                  ...prev,
                  role: event.target.value as UserRole,
                }))
              }
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          {editError ? (
            <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {editError}
            </p>
          ) : null}
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setEditingUser(null)}
            >
              Cancel
            </Button>
            <Button type="submit">Save changes</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
