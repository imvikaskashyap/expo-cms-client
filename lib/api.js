import axios from "axios";

const api = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1",
});

export async function fetchPublicPosts() {
  const res = await api.get("/public/posts");
  return res.data;
}

export async function fetchPublicPostBySlug(slug) {
  const res = await api.get(`/public/posts/${slug}`);
  return res.data;
}

export async function fetchPublicPageBySlug(slug) {
  const res = await api.get(`/public/pages/${slug}`);
  return res.data;
}
