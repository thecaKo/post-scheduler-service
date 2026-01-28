import { postQueue } from "./post-queue";

interface Post {
  id: string;
  content: string;
  scheduledAt: Date;
}

export async function schedulePost(post: Post) {
  const now = new Date();
  const delay = post.scheduledAt.getTime() - now.getTime();
  console.log("Delay em ms:", delay);

  if (delay < 0) {
    throw new Error("scheduled time must be in the future");
  }

  await postQueue.add("publish-post", { post }, { delay });

  console.log(`Job agendado para o post ${post.id} com delay de ${delay} ms`);
}
