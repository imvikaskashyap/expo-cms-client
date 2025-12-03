"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Box, Typography, Chip, Divider } from "@mui/material";
import Layout from "../../../components/Layout";
import { fetchPublicPostBySlug } from "../../../lib/api";

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;

    fetchPublicPostBySlug(slug)
      .then((data) => {
        setPost(data);
        setNotFound(false);
      })
      .catch(() => setNotFound(true));
  }, [slug]);

  if (notFound) {
    return (
      <Layout>
        <Typography variant="h5">Post not found</Typography>
      </Layout>
    );
  }

  if (!post) {
    return (
      <Layout>
        <Typography>Loading...</Typography>
      </Layout>
    );
  }

  return (
    <Layout>
      <Box sx={{ maxWidth: 800 }}>
        <Box
          sx={{
            display: "flex",
            gap: 2,
            alignItems: "center",
            mb: 1,
            flexWrap: "wrap",
          }}
        >
          {post.category && <Chip label={post.category} size="small" />}
          {post.publishedAt && (
            <Typography variant="body2" color="textSecondary">
              {new Date(post.publishedAt).toLocaleString()}
            </Typography>
          )}
        </Box>

        <Typography variant="h4" gutterBottom>
          {post.title}
        </Typography>

        <Divider sx={{ mb: 2 }} />

        {post.imageUrl && (
          <Box sx={{ mb: 2 }}>
            <img
              src={post.imageUrl}
              alt={post.title}
              style={{
                width: "100%",
                maxHeight: 400,
                objectFit: "cover",
              }}
            />
          </Box>
        )}

        <Box
          sx={{ mt: 2 }}
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </Box>
    </Layout>
  );
}
