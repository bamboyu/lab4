import { useParams } from "react-router-dom";
import useFetch from "../components/useFetch";

export default function PostDetail() {
  const { postId } = useParams();

  const { data, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`
  );

  return (
    <div className="p-6">
      {loading && <p>Loading...</p>}
      {error && <p>Error loading post</p>}

      {data && (
        <div>
          <h2 className="text-2xl font-bold">{data.title}</h2>
          <p className="mt-2">{data.body}</p>
        </div>
      )}
    </div>
  );
}
