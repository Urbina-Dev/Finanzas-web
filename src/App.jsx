import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadExpenses() {
      try {
        const response = await fetch(`${API_URL}/expenses`);
        if(!response.ok) {
          const body = await response.json().catch(()=>null)
          throw new Error(body?.error ?? `HTTP ${response.status}`);

        }
        const data = await response.json();
        setExpenses(data)
      } catch (err) {
        setError(err.message)
      } finally{
        setLoading(false);
      }
    }
    loadExpenses();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <main>
      <h1>Finanzas</h1>
      {expenses.length === 0 ? (
        <p>No expenses yet.</p>
      ) : (
        <ul>
          {expenses.map((expense) => (
            <li key={expense.id}>
              {expense.description}: ${expense.amount} ({expense.category})
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;
