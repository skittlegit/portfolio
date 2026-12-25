"use client";

import { LazyMotion, domAnimation } from "framer-motion";

// Components animate with the bare `m.*` elements and get their features from
// here. `motion.*` would bundle layout and drag support, which nothing on the
// site uses; `strict` throws in development if one slips in.
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
