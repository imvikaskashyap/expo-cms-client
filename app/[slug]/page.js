"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Box, Typography, Divider } from "@mui/material";
import Layout from "../../components/Layout";
import { fetchPublicPageBySlug } from "../../lib/api";

export default function DynamicPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [page, setPage] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;

    if (slug === "blog") {
      router.replace("/blog");
      return;
    }

    fetchPublicPageBySlug(slug)
      .then((data) => {
        setPage(data);
        setNotFound(false);
      })
      .catch(() => setNotFound(true));
  }, [slug, router]);

  if (!slug || slug === "blog") return null;

  if (notFound) {
    return (
      <Layout>
        <Typography variant="h5">Page not found</Typography>
      </Layout>
    );
  }

  if (!page) {
    return (
      <Layout>
        <Typography>Loading...</Typography>
      </Layout>
    );
  }

  return (
    <Layout>
      <Box sx={{ maxWidth: 800 }}>
        <Typography variant="h4" gutterBottom>
          {page.title}
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <Box
          sx={{ mt: 2 }}
          dangerouslySetInnerHTML={{ __html: page.content }}
        />
      </Box>
    </Layout>
  );
}
