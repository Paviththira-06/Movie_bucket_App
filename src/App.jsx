import React, {
  useReducer,
  useRef,
  useContext,
  useMemo,
  useCallback,
  createContext,
} from "react";

/* THEME CONTEXT  */
const ThemeContext = createContext();

/*  THEME REDUCER  */
function themeReducer(state, action) {
  if (action.type === "TOGGLE_THEME") {
    return state === "light" ? "dark" : "light";
  }
  return state;
}

/* MOVIE REDUCER  */
function movieReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        { id: Date.now(), title: action.payload, watched: false },
      ];
    case "TOGGLE":
      return state.map((m) =>
        m.id === action.payload ? { ...m, watched: !m.watched } : m
      );
    case "REMOVE":
      return state.filter((m) => m.id !== action.payload);
    default:
      return state;
  }
}

/*  APP  */
export default function App() {
  const [movies, dispatch] = useReducer(movieReducer, []);
  const [theme, themeDispatch] = useReducer(themeReducer, "light");
  const inputRef = useRef(null);

  const addMovie = useCallback(() => {
    const value = inputRef.current.value.trim();
    if (!value) return;
    dispatch({ type: "ADD", payload: value });
    inputRef.current.value = "";
    inputRef.current.focus();
  }, []);

  const toggleMovie = useCallback(
    (id) => dispatch({ type: "TOGGLE", payload: id }),
    []
  );
  const removeMovie = useCallback(
    (id) => dispatch({ type: "REMOVE", payload: id }),
    []
  );

  const stats = useMemo(() => {
    const watched = movies.filter((m) => m.watched).length;
    return { total: movies.length, watched };
  }, [movies]);

  const pageBg = theme === "light" ? "bg-gray-100" : "bg-gray-900";
  const cardBg = theme === "light" ? "bg-white" : "bg-gray-800";
  const textClr = theme === "light" ? "text-gray-900" : "text-gray-100";
  const inputClr =
    theme === "light"
      ? "bg-white text-black"
      : "bg-gray-700 text-white border-gray-600";

  return (
    <ThemeContext.Provider value={{ theme, themeDispatch }}>
      <div
        className={`${pageBg} ${textClr} min-h-screen flex items-center justify-center px-4 transition-colors`}
      >
        {/*  CARD */}
        <div
          className={`${cardBg} w-full max-w-2xl p-8 rounded-2xl shadow-xl transition-colors`}
        >
          <Header />

          {/* INPUT */}
          <div className="flex gap-3 mb-6">
            <input
              ref={inputRef}
              type="text"
              placeholder="Add a movie..."
              className={`flex-1 px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-400 ${inputClr}`}
            />
            <button
              onClick={addMovie}
              className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
            >
              Add
            </button>
          </div>

          {/* MOVIE LIST */}
          <ul className="space-y-3 mb-6">
            {movies.map((movie) => (
              <li
                key={movie.id}
                className={`flex justify-between items-center px-4 py-3 rounded-xl ${
                  theme === "light" ? "bg-gray-100" : "bg-gray-700"
                }`}
              >
                {/* WATCHED - BLUE */}
                <span
                  onClick={() => toggleMovie(movie.id)}
                  className={`cursor-pointer text-lg ${
                    movie.watched
                      ? "line-through text-blue-500 font-semibold"
                      : ""
                  }`}
                >
                  {movie.title}
                </span>

                <div className="flex gap-2">
                  <button
                    onClick={() => toggleMovie(movie.id)}
                    className="px-3 py-1.5 rounded-md bg-blue-500 text-white text-sm hover:bg-blue-600 transition"
                  >
                    {movie.watched ? "Unwatch" : "Watched"}
                  </button>
                  <button
                    onClick={() => removeMovie(movie.id)}
                    className="px-3 py-1.5 rounded-md bg-red-500 text-white text-sm hover:bg-red-600 transition"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {/* STATS */}
          <div className="flex justify-between text-base font-medium">
            <p>Total Movies: {stats.total}</p>
            <p className="text-blue-500">
              Watched: {stats.watched}
            </p>
          </div>
        </div>
      </div>
    </ThemeContext.Provider>
  );
}

/* HEADER  */
function Header() {
  const { theme, themeDispatch } = useContext(ThemeContext);

  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-3xl font-bold">Favorite Movies🎬</h1>
      <button
        onClick={() => themeDispatch({ type: "TOGGLE_THEME" })}
        className="px-4 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600 transition"
      >
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>
    </div>
  );
}
