import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { createUser, deleteUser, fetchUsers } from "./api/users";
import type { CreateUserInput, User, UserRole } from "./types/user";
import { fetchMe, getToken, setToken, clearToken, login } from "./api/auth";
import { AuthUser } from "./types/auth"
const emptyForm: CreateUserInput = {
  email: "",
  password: "",
  full_name: "",
  role: "user",
};

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<CreateUserInput>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [email, setEmail] = useState("dixon@example.com");
  const [password, setPassword] = useState("password123");
  const [user, setUser] = useState<AuthUser | null>(null);
 



  //------ login logic ------\\
  
  useEffect(() => {
    const token = getToken();
    if (!token) {
      setLoading(false);
      return;
    }

    fetchMe(token)
      .then(setUser)
      .catch(() => {
        clearToken();
      })
      .finally(() => setLoading(false));
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const result = await login(email, password);
      setToken(result.token);
      setUser(result.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setSubmitting(false);
    }
  }

  function onLogout() {
    clearToken();
    setUser(null);
  }




  //----- end login logic -----\\



 

  async function onDelete(id: string) {
    setError(null);
    try {
      await deleteUser(id);
      await loadUsers();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete user");
    }
  }

  async function loadUsers() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUsers();
      setUsers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load users");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadUsers();
  }, []);

 

  if (loading) {
    return <p className="p-8 text-slate-500">Loading...</p>;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <header className="mb-8">
      <button
            type="button"
            onClick={onLogout}
            className="mt-8 w-full rounded-md border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50"
          >
            Log out
          </button>
        <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
          System 1
        </p>
        <h1 className="mt-1 text-3xl font-semibold text-slate-900">
          Users System
        </h1>
        <p className="mt-2 text-slate-600">
          Source of truth for user accounts. Main System can only log in users
          that exist here.
        </p>
      </header>

      {error && (
        <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <section className="mb-8 rounded-lg border border-slate-200 bg-white p-5">
        <h2 className="mb-4 text-lg font-medium">Create user</h2>
        <form
          onSubmit={onSubmit}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-slate-700">Full name</span>
            <input
              required
              value={form.full_name}
              onChange={(e) =>
                setForm((f) => ({ ...f, full_name: e.target.value }))
              }
              className="rounded-md border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-slate-700">Email</span>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm((f) => ({ ...f, email: e.target.value }))
              }
              className="rounded-md border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-slate-700">Password</span>
            <input
              required
              type="password"
              minLength={6}
              value={form.password}
              onChange={(e) =>
                setForm((f) => ({ ...f, password: e.target.value }))
              }
              className="rounded-md border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-slate-700">Role</span>
            <select
              value={form.role}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  role: e.target.value as UserRole,
                }))
              }
              className="rounded-md border border-slate-300 px-3 py-2"
            >
              <option value="user">user</option>
              <option value="admin">admin</option>
            </select>
          </label>
          <div className="flex items-end">
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-60"
            >
              {submitting ? "Saving..." : "Add user"}
            </button>
          </div>
        </form>
      </section>

      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="text-lg font-medium">Users table</h2>
          <button
            type="button"
            onClick={() => void loadUsers()}
            className="rounded-md border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50"
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <p className="px-5 py-8 text-slate-500">Loading...</p>
        ) : users.length === 0 ? (
          <p className="px-5 py-8 text-slate-500">No users yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-5 py-3 font-medium">Name</th>
                  <th className="px-5 py-3 font-medium">Email</th>
                  <th className="px-5 py-3 font-medium">Role</th>
                  <th className="px-5 py-3 font-medium">Created</th>
                  <th className="px-5 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-t border-slate-100">
                    <td className="px-5 py-3">{user.full_name}</td>
                    <td className="px-5 py-3">{user.email}</td>
                    <td className="px-5 py-3 capitalize">{user.role}</td>
                    <td className="px-5 py-3">
                      {new Date(user.created_at).toLocaleString()}
                    </td>
                    <td className="px-5 py-3">
                      <button
                        type="button"
                        onClick={() => void onDelete(user.id)}
                        className="text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );  
}
