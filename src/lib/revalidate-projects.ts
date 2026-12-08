import { revalidatePath } from "next/cache";

export function revalidateProjectPages(slugs: readonly string[] = []) {
  revalidatePath("/");
  revalidatePath("/work");
  revalidatePath("/sitemap.xml");
  revalidatePath("/work/[slug]", "page");

  for (const slug of new Set(slugs)) {
    revalidatePath(`/work/${slug}`);
  }
}
