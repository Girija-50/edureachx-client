import { useEffect, useState } from "react";
import axios from "axios";

interface Post {
  _id: string;
  title: string;
  content: string;
  likes: number;
  reports: number;
}

export default function Community() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [posts, setPosts] = useState<Post[]>([]);
  const [search, setSearch] = useState("");

  const API_URL = "http://localhost:5000/api";

  // Load Posts
  const fetchPosts = async () => {
    try {
      const res = await axios.get(
        `${API_URL}/posts`
      );

      setPosts(res.data);

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Create Post
  const createPost = async () => {
    try {

      if (!title || !content) {
        alert("Fill all fields");
        return;
      }

      await axios.post(
        `${API_URL}/posts`,
        {
          userId: "123",
          title,
          content
        }
      );

      setTitle("");
      setContent("");

      fetchPosts();

      alert("Post Created");

    } catch (error) {
      console.error(error);
    }
  };

  // Like Post
  const likePost = async (
    postId: string
  ) => {

    try {

      await axios.post(
        `${API_URL}/posts/${postId}/like`
      );

      fetchPosts();

    } catch (error) {

      console.error(error);

    }
  };

  // Report Post
  const reportPost = async (
    postId: string
  ) => {

    try {

      await axios.post(
        `${API_URL}/posts/${postId}/report`
      );

      fetchPosts();

    } catch (error) {

      console.error(error);

    }
  };

  // Search Posts
  const searchPosts = async (
    keyword: string
  ) => {

    setSearch(keyword);

    if (!keyword) {
      fetchPosts();
      return;
    }

    try {

      const res = await axios.get(
        `${API_URL}/posts/search?keyword=${keyword}`
      );

      setPosts(res.data);

    } catch (error) {

      console.error(error);

    }
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "800px",
        margin: "0 auto"
      }}
    >
      <h1>Student Community Forum</h1>

      <hr />

      <h2>Create Post</h2>

      <input
        type="text"
        placeholder="Post Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px"
        }}
      />

      <textarea
        placeholder="Write your post..."
        value={content}
        onChange={(e) =>
          setContent(e.target.value)
        }
        rows={5}
        style={{
          width: "100%",
          padding: "10px"
        }}
      />

      <br />
      <br />

      <button onClick={createPost}>
        Create Post
      </button>

      <hr />

      <h2>Search Posts</h2>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) =>
          searchPosts(e.target.value)
        }
        style={{
          width: "100%",
          padding: "10px"
        }}
      />

      <hr />

      <h2>Recent Discussions</h2>

      {posts.length === 0 ? (
        <p>No Posts Found</p>
      ) : (
        posts.map((post) => (
          <div
            key={post._id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "8px"
            }}
          >
            <h3>{post.title}</h3>

            <p>{post.content}</p>

            <div
              style={{
                display: "flex",
                gap: "10px"
              }}
            >
              <button
                onClick={() =>
                  likePost(post._id)
                }
              >
                👍 {post.likes}
              </button>

              <button
                onClick={() =>
                  reportPost(post._id)
                }
              >
                🚩 Report
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}