import { schedulePost } from "./schedule-post";

async function main() {
  const post1 = {
    id: "1",
    content: "Esse é o conteúdo do post",
    scheduledAt: new Date(Date.now() + 10_000),
  };

  const post2 = {
    id: "1",
    content: "Esse é o conteúdo do post2222",
    scheduledAt: new Date("2026-01-28T22:47:00Z"),
  };

  try {
    await schedulePost(post1);
    await schedulePost(post2);
  } catch (error) {
    console.error(error);
  }
}

main();
