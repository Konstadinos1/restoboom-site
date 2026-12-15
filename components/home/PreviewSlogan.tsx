"use client";

import { useEffect, useState } from "react";
import { KeepHyphensTogether } from "./shared";

/**
 * Preview builds only: lets the owner compare hero slogans on the real page with ?slogan=1, 2 or 3.
 * Without the parameter (and always without JavaScript) the page shows the default headline.
 */
export default function PreviewSlogan({ fallback, options }: { fallback: string; options: readonly string[] }) {
  const [text, setText] = useState(fallback);
  useEffect(() => {
    const n = Number(new URLSearchParams(window.location.search).get("slogan"));
    if (Number.isInteger(n) && n >= 1 && n <= options.length) setText(options[n - 1]);
  }, [options]);
  return <KeepHyphensTogether text={text} />;
}
