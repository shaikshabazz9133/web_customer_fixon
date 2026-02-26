"use client";

import { useEffect, useState } from "react";
import { subscribeLoading } from "@/lib/api";
import Loader from "./Loader";

export default function GlobalLoaderClient() {
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const unsub = subscribeLoading((v) => setLoading(v));
    return unsub;
  }, []);

  if (!loading) return null;
  return <Loader text="Please wait..." />;
}
