import React from "react";

const LoadingPage = () => {
  return (
    <main
      role="status"
      aria-live="polite"
      className="flex min-h-svh flex-col items-center justify-center gap-5 bg-background p-4"
    >
      {/* Three brand circles that pulse one after another */}
      <div aria-hidden="true" className="flex items-center gap-3">
        <span className="size-5 rounded-full bg-[#1F6FEB] motion-safe:animate-[pulse-dot_1.2s_ease-in-out_infinite]" />
        <span className="size-5 rounded-full bg-[#2BB673] motion-safe:animate-[pulse-dot_1.2s_ease-in-out_0.2s_infinite]" />
        <span className="size-5 rounded-full bg-[#E8383D] motion-safe:animate-[pulse-dot_1.2s_ease-in-out_0.4s_infinite]" />
      </div>
      <p className="text-sm text-muted-foreground">
        লোড হচ্ছে, একটু অপেক্ষা করুন...
      </p>
    </main>
  );
};

export default LoadingPage;
