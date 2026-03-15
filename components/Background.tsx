import React from "react";

export const Background: React.FC = () => {
  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[42rem] bg-[radial-gradient(circle_at_top_left,rgba(219,175,92,0.24),transparent_42%),radial-gradient(circle_at_top_right,rgba(255,255,255,0.92),transparent_38%),linear-gradient(180deg,rgba(248,243,234,0.98),rgba(248,243,234,0.82)_42%,rgba(245,239,229,0.2))]" />
      <div className="pointer-events-none absolute left-[-10rem] top-[30rem] h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(204,162,92,0.16),transparent_68%)] blur-2xl" />
      <div className="pointer-events-none absolute bottom-[20rem] right-[-8rem] h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(38,32,28,0.12),transparent_68%)] blur-3xl" />
    </>
  );
};
