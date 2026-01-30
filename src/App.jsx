import { useState } from 'react'


function App() {
  //const [count, setCount] = useState(0)

  const [author, setAuthor] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [posts, setPosts] = useState([]);
  const nuovoPost = {
    author: author,
    title: title,
    body: body,
    isPublic: isPublic
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setPosts([...posts, nuovoPost]);
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Author:</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>

        <div>
          <label>Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
          <label>Body:</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </div>

        <div>
          <label>Public:</label>
          <input
            type="checkbox"
            checked={isPublic}
            onChange={(e) => setIsPublic(e.target.checked)}
          />
        </div>

        <button type="submit">Submit</button>

        <div>
          <h2>Posts:</h2>
          <ul>
            {posts.map((post, index) => (
              <li key={index}>
                <h3>{post.title} {post.isPublic ? "(Public)" : "(Private)"}</h3>
                <p>{post.body}</p>
                <p><em>by {post.author}</em></p>
              </li>
            ))}
          </ul>
        </div>

      </form>
    </div>
  )
}




export default App
