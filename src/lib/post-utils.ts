export function getCategoryLabel(post: {
  category?: string;
  categories?: string[];
}): string {
  if (post.category) return post.category;
  if (post.categories?.length) return post.categories[0]!;
  return "Uncategorized";
}
