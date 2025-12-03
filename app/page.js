"use client";
import React, { useEffect, useState } from "react";
import { Typography, Grid, Box, Button } from "@mui/material";
import Link from "next/link";
import Layout from "../components/Layout";
import PostCard from "../components/PostCard";
import { fetchPublicPosts } from "../lib/api";

export default function HomePage() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchPublicPosts()
      .then((data) => setPosts(data || []))
      .catch(console.error);
  }, []);

  return (
    <Layout>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Welcome
        </Typography>
        <Typography variant="body1" color="textSecondary">
          This is a simple blog frontend built with Next.js. Content comes from
          the custom admin panel.
        </Typography>
      </Box>

      <Box
        sx={{
          mb: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h5">Latest Posts</Typography>
        {posts.length > 0 && (
          <Button
            variant="text"
            component={Link}
            href="/blog"
            sx={{ textTransform: "none" }}
          >
            View all
          </Button>
        )}
      </Box>

      {posts.length === 0 ? (
        <Typography color="textSecondary">
          No posts yet. Create one from the admin panel.
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {posts.map((post) => (
            <Grid item xs={12} sm={6} md={4} key={post.id}>
              <PostCard post={post} />
            </Grid>
          ))}
        </Grid>
      )}
    </Layout>
  );
}
