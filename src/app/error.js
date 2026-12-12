"use client";

import Link from "next/link";
import { useEffect } from "react";

/* Shown only if a page throws in the browser; every page is pre-rendered HTML. */
export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main">
      <section className="wrap nf">
        <b>!</b>
        <h1>
          <span lang="en">Something went wrong</span>
          <span lang="bn">কিছু একটা সমস্যা হয়েছে</span>
        </h1>
        <p>
          <span lang="en">The page could not load. Please try again.</span>
          <span lang="bn">পেজটি লোড হয়নি। আবার চেষ্টা করুন।</span>
        </p>
        <div className="btns">
          <button type="button" className="btn btn-primary btn-lg" onClick={() => reset()}>
            <span lang="en">Try again</span>
            <span lang="bn">আবার চেষ্টা করুন</span>
          </button>
          <Link className="btn btn-outline btn-lg" href="/">
            <span lang="en">Go to home</span>
            <span lang="bn">হোমে যান</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
