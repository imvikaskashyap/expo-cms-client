"use client";
import React from "react";
import {
  Card,
  CardActionArea,
  CardContent,
  Typography,
  Chip,
  Box,
} from "@mui/material";
import Link from "next/link";

const PostCard = ({ post }) => {
  return (
    <Card elevation={1}>
      <CardActionArea component={Link} href={`/blog/${post.slug}`}>
        {post.imageUrl && (
          <Box sx={{ height: 180, overflow: "hidden" }}>
            <img
              src={post.imageUrl}
              alt={post.title}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </Box>
        )}
        <CardContent>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 1,
              alignItems: "center",
            }}
          >
            {post.category && (
              <Chip label={post.category} size="small" />
            )}
            {post.publishedAt && (
              <Typography variant="caption" color="textSecondary">
                {new Date(post.publishedAt).toLocaleDateString()}
              </Typography>
            )}
          </Box>

          <Typography variant="h6" gutterBottom>
            {post.title}
          </Typography>

          {post.excerpt && (
            <Typography variant="body2" color="textSecondary">
              {post.excerpt}
            </Typography>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default PostCard;
