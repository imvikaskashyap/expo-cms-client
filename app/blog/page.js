"use client";
import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Typography,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
} from "@mui/material";
import Layout from "../../components/Layout";
import PostCard from "../../components/PostCard";
import { fetchPublicPosts } from "../../lib/api";

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    fetchPublicPosts()
      .then((data) => setPosts(data || []))
      .catch(console.error);
  }, []);

  const categories = useMemo(() => {
    const set = new Set();
    posts.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = search.toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = category === "all" || post.category === category;

      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        (post.excerpt || "").toLowerCase().includes(q) ||
        (post.metaTitle || "").toLowerCase().includes(q) ||
        (post.metaDescription || "").toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [posts, search, category]);

  return (
    <Layout>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Blog
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Browse all published posts. Use search and category filter.
        </Typography>
      </Box>

      <Paper
        elevation={1}
        sx={{
          mb: 4,
          p: 2,
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 2,
        }}
      >
        <TextField
          label="Search posts"
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ flex: 1 }}
        />

        <FormControl size="small" sx={{ width: { xs: "100%", md: 200 } }}>
          <InputLabel id="category-label">Category</InputLabel>
          <Select
            labelId="category-label"
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <MenuItem value="all">All</MenuItem>
            {categories.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Paper>

      {filteredPosts.length === 0 ? (
        <Typography color="textSecondary">
          No posts match your filters.
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {filteredPosts.map((post) => (
            <Grid item xs={12} sm={6} md={4} key={post.id}>
              <PostCard post={post} />
            </Grid>
          ))}
        </Grid>
      )}
    </Layout>
  );
}
