import { Link } from "react-router-dom";
import useFetch from "../components/useFetch";

export default function Dashboard() {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Dashboard</h1>

      {loading && <p>Loading...</p>}
      {error && <p>Error loading posts</p>}

      <ul className="mt-4 space-y-2">
        {data &&
          data.map((post) => (
            <li key={post.id}>
              <Link
                className="text-blue-600 underline"
                to={`/dashboard/post/${post.id}`}
              >
                {post.title}
              </Link>
            </li>
          ))}
      </ul>
    </div>
  );
}
