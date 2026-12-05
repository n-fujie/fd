"use client";

import { useEffect } from "react";

/** The home page used to hold every section under #anchors. Old links such as
 * /#publications or /#contact are forwarded to the page that now holds them. */
const MAP: Record<string, string> = {
  publications: "/research#publications",
  direction: "/research",
  technology: "/technology",
  film: "/products#snn-film",
  research: "/research#projects",
  development: "/research#development",
  methods: "/research#evidence",
  foundation: "/about#foundation",
  collaboration: "/partnerships",
  about: "/about",
  contact: "/contact",
};

export default function HashRedirect() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id && MAP[id]) window.location.replace(MAP[id]);
  }, []);
  return null;
}
