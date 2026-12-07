import { useEffect, useState } from "react";
import PostCard from "./PostCard.jsx";
import SearchBar from "./SearchBar.jsx";

function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);    // счетчик обновлений
  const [search, setSearch] = useState("");    // текст поиска

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      try 
      {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          { signal: controller.signal }
        );

        if (!response.ok) 
        {
          throw new Error(`Ошибка сервера: ${response.status}`);
        }

        const data = await response.json();
        setPosts(data);

      } catch (err) 
      {
        
        if (err.name !== "AbortError") 
        {
          setError(err.message);
        }

      } finally 
      {
        
        if (!controller.signal.aborted) 
        {
          setLoading(false);
        }

      }
    }

    fetchPosts();

    return () => controller.abort();
  }, [reloadKey]);    // если изменился reloadKey повторится запрос 


  // фильтрация уже загруженного массива    // без повторного запроса к API
  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );


  return (
    <section>

      <div className="toolbar">
        <SearchBar value={search} onChange={setSearch} />
        <button
          className="reload-button"
          onClick={() => setReloadKey((value) => value + 1)}
        >
          Обновить данные
        </button>
      </div>

      {loading && <p className="message">Загрузка публикаций ...</p>}

      {!loading && error && (
        <p className="error">Не удалось загрузить данные! Ошибка: {error}</p>
      )}

      {!loading && !error && filteredPosts.length === 0 && (
        <p className="message">Публикации не найдены!</p>
      )}

      {!loading && !error && filteredPosts.length > 0 && (
        <div className="post-list">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

    </section>
  );
}

export default PostList;