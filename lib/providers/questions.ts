// Mock question provider. Replace with a documented API when one is available.
export const BANK: Record<string, string[]> = {
  React: ["What is the virtual DOM?", "What is the difference between props and state?", "When would you use useEffect?"],
  "Node.js": ["What is the event loop?", "What is middleware in Express?", "How do you handle errors in async code?"],
  DSA: ["What is the difference between an array and a linked list?", "How does binary search work?", "What is a hash table?"],
  "System Design": ["What is load balancing?", "When would you add a cache?", "How would you design a URL shortener?"],
  SQL: ["What is the difference between WHERE and HAVING?", "Explain the types of joins.", "What is an index?"],
};

export function getQuestions(topics: string[], count: number): string[] {
  return [0, 1, 2].flatMap((i) => topics.map((t) => BANK[t][i])).slice(0, count);
}
