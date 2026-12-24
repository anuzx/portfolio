export type Post = {
  title: string;
  description: string;
  date: string;
  url: string;
};

export const posts: Post[] = [
  {
    title: "Understanding RL Environments from First Principles",
    description:
      "This article breaks down what a reinforcement learning environment actually is covering agents, states, actions, rewards, episodes, and the reset loop and how to design one from first principles.",

    date: "2026-12-19",
    url: "https://x.com/0xzdev/status/2134088680231113124",
  },
  {
    title:
      "AI Inference part 2: how to run llms across many gpus without burning money",
    description:
      "This article explains how to run LLMs across multiple GPUs without burning money, covering GPU memory, parallelism strategies, and practical optimization techniques for cost-efficient inference at scale.",
    date: "2026-12-3",
    url: "https://x.com/0xzdev/status/2128518633810985356",
  },
  {
    title: "Introduction to AI Inference: How LLMs Serve Millions at Scale ?",
    description:
      "This article breaks down how AI inference works covering the prefill and decode phases, inference engines, key performance metrics, and the optimization techniques that make serving LLMs fast and efficient.",
    date: "2026-11-30",
    url: "https://x.com/0xzdev/status/2127454348682887502",
  },
  {
    title: "Vulnerabilities Every Developer Should Know—[Part 1]",
    description:
      "This article explores four critical security vulnerabilities every backend engineer should understand",
    date: "2026-11-5",
    url: "https://medium.com/@anujparasar1101/vulnerabilities-every-developer-should-know-part-1-ef66a083cc34",
  },
  {
    title: "The Journey of Your Input in an LLM",
    description:
      "This article traces the journey of your input through an LLM, from raw text to the final generated response.",
    date: "2026-08-21",
    url: "https://medium.com/@anujparasar1101/the-journey-of-your-input-in-an-llm-9926a92599c1",
  },
  {
    title:
      "A Beginner’s Journey Through the History of AI: From MLPs to Transformers",
    description:
      "This article explains that journey in simple terms, starting from the earliest neural networks and ending with Transformers.",
    date: "2026-07-24",
    url: "https://medium.com/@anujparasar1101/a-beginners-journey-through-the-history-of-ai-from-mlps-to-transformers-382ade1ef76c",
  },
];
