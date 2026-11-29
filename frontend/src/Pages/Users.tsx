import { type SubmitEvent, useState } from "react";
import { useAuth, useUsers } from "../hooks/useUsers";

export function Users() {
  const { users, loading, error, fetchUsers, updateUser, deleteUser } = useUsers();
  const { signup, login } = useAuth();
  // use state is used to hold information and values throughout the component,
  //  information can then be passed to the signup and login functions to create or log in a user.
  //  status is used to display messages to the user about the success or failure of their actions.
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [role, setRole] = useState("attendee");
  const [status, setStatus] = useState("");

  const handleSignup = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const user = await signup({ email, password, firstName, lastName, role });
      setStatus(`Signed up as ${user.email}`);
      await fetchUsers();
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Error");
    }
  };

  const handleLogin = async () => {
    try {
      const user = await login({ email, password });
      setStatus(`Logged in as ${user.email}`);
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Error");
    }
  };

  return (
    <div>
      <h1>Users</h1>
      <form onSubmit={handleSignup}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
        />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="attendee">Attendee</option>
          <option value ="organizer">Organizer</option>
        </select>
        <button type="submit">Sign Up</button>
      </form>
      <button onClick={handleLogin}>Log In</button>
      <button onClick={fetchUsers}>Fetch Users</button>
      <button onClick={() => updateUser(1, { firstName: "Updated" })}>Update User 1</button>
      <button onClick={() => deleteUser(1)}>Delete User 1</button>
      <button onClick={() => deleteUser(2)}>Delete User 2</button>
      <button onClick={() => deleteUser(3)}>Delete User 3</button>
      <button onClick={() => deleteUser(4)}>Delete User 4</button>
      {status && <p>{status}</p>}
      {loading && <p>Loading users...</p>}
      {error && <p>Error: {error}</p>}
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.firstName} {user.lastName} ({user.email}) - Role: {user.role}
            <button onClick={() => deleteUser(user.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Users;
