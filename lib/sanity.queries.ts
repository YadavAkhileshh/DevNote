export const allNotesQuery = `
  *[_type == "note"] | order(createdAt desc) {
    title,
    slug,
    createdAt
  }
`;

export const singleNoteQuery = `
  *[_type == "note" && slug.current == $slug][0] {
    title,
    content,
    createdAt
  }
`;
export const chatsQuery = `
  *[_type == "aiChat"] | order(createdAt desc)[0..5] {
    question,
    answer
  }
`;

export const allBlogsQuery = `
  *[_type == "blog"] | order(publishedAt desc) {
    title,
    slug,
    excerpt,
    coverImage
  }
`;



export const singleBlogQuery = `
  *[_type == "blog" && slug.current == $slug][0] {
    title,
    content,
    publishedAt
  }
`;

