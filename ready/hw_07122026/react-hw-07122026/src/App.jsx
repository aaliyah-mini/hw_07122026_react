import PostList from "./components/PostList.jsx";
import "./App.css";

function App() {
  return (
    <main className="container">
      <h1>Каталог публикаций</h1>
      <p>Данные загружаются с тестового API</p>
      <PostList />
    </main>
  );
}

export default App; 