import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);
  const initialState = {
    description: "",
    amount: "",
    category: "general",
  };
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    async function loadExpenses() {
      try {
        const response = await fetch(`${API_URL}/expenses`);
        if (!response.ok) {
          const body = await response.json().catch(() => null);
          throw new Error(body?.error ?? `HTTP ${response.status}`);
        }
        const data = await response.json();
        setExpenses(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadExpenses();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  const handleDelete = async (id) => {
    console.log(id)
    setActionError(null);
    try {
      const response = await fetch(`${API_URL}/expenses/${id}`, {
        method: "DELETE",
      });
      const responseBody = await response.json().catch(() => null);
      if (!response.ok)
        throw new Error(`${responseBody?.error ?? response.status}`);

      setExpenses((prev) => prev.filter((e) => e.id !== id));
    } catch (err) {
      setActionError(err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setActionError(null);
    const formAmount = Number(form.amount);
    if (
      form.description.trim() === "" ||
      !Number.isFinite(formAmount) ||
      formAmount <= 0
    ) {
      alert(
        "Description must be longer, amount cannot be zero or less, amount needs to be a number"
      );
      return;
    }
    try {
      const response = await fetch(`${API_URL}/expenses`, {
        method: "POST",
        body: JSON.stringify({ ...form, amount: formAmount }),
        headers: {
          "Content-type": "application/json",
        },
      });
      const responseBody = await response.json().catch(() => null);
      if (!response.ok)
        throw new Error(`${responseBody?.error ?? response.status}`);
      setExpenses((prev) => [...prev, responseBody]);
      setForm(initialState);
    } catch (err) {
      setActionError(err.message);
    }
  };

  return (
    <main>
      <h1>Finanzas</h1>
      <form onSubmit={handleSubmit}>
        <input
          name="description"
          onChange={(e) =>
            setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
          }
          value={form.description}
          placeholder="Description"
          required
        />
        <input
          name="amount"
          type="number"
          min="0.01"
          step="0.01"
          onChange={(e) =>
            setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
          }
          value={form.amount}
          placeholder="Amount"
          required
        />
        <select
          name="category"
          onChange={(e) =>
            setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
          }
          value={form.category}
        >
          <option value="general">General</option>
          <option value="food">Food</option>
          <option value="transport">Transport</option>
          <option value="home">Home</option>
        </select>
        <button type="submit">Agregar</button>
      </form>

      {actionError && <p role="alert">Error: {actionError}</p>}

      {expenses.length === 0 ? (
        <p>No expenses yet.</p>
      ) : (
        <ul>
          {expenses.map((expense) => (
            <li key={expense.id}>
              {expense.description}: ${expense.amount} ({expense.category})
              <button onClick={() => handleDelete(expense.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;