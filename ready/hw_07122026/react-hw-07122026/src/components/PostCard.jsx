function PostCard({ post }) {
  return (
    <article className="post-card">
      <p className="post-id">ID публикации: {post.id}</p>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
      <p className="post-author">ID автора (userId): {post.userId}</p>
    </article>
  );
}

export default PostCard;