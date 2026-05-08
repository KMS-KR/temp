import { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'todoApp.todos';

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setTodos(JSON.parse(saved));
      } catch {
        setTodos([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const completedCount = useMemo(
    () => todos.filter((todo) => todo.completed).length,
    [todos]
  );

  const addTodo = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    setTodos((current) => [
      ...current,
      {
        id: Date.now(),
        text: trimmed,
        completed: false
      }
    ]);
    setInput('');
  };

  const toggleTodo = (id) => {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((current) => current.filter((todo) => todo.id !== id));
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      addTodo();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-slate-100 to-sky-100 px-4 py-8">
      <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-xl shadow-slate-200/80 backdrop-blur-md sm:p-8">
        <div className="mb-6 text-center">
          <p className="mb-2 text-sm uppercase tracking-[0.3em] text-sky-700">React + Tailwind</p>
          <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">할 일 목록</h1>
          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            할 일을 추가하고 체크하면 자동으로 저장됩니다.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="새 할 일을 입력하세요"
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
          />
          <button
            type="button"
            onClick={addTodo}
            className="inline-flex items-center justify-center rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-200"
          >
            추가
          </button>
        </div>

        <div className="mt-8 space-y-4">
          {todos.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center text-slate-500">
              아직 추가된 할 일이 없어요.
            </div>
          ) : (
            <ul className="space-y-3">
              {todos.map((todo) => (
                <li
                  key={todo.id}
                  className="flex items-center justify-between rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm"
                >
                  <label className="flex flex-1 cursor-pointer items-center gap-3">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                      className="h-5 w-5 rounded-md border-slate-300 text-sky-600 focus:ring-sky-400"
                    />
                    <span
                      className={`block text-sm sm:text-base ${
                        todo.completed ? 'text-slate-400 line-through' : 'text-slate-900'
                      }`}
                    >
                      {todo.text}
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={() => deleteTodo(todo.id)}
                    className="ml-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
                    aria-label="삭제"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-2 rounded-3xl bg-sky-50 p-4 text-sm text-slate-700 sm:flex-row sm:items-center sm:justify-between">
          <span>총 {todos.length}개</span>
          <span>{completedCount}개 완료</span>
        </div>
      </div>
    </div>
  );
}

export default App;
