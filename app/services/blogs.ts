const blogs = [
  {
    id: 2,
    title: "Go To Statement Considered Harmful",
    author: "Edsger W. Dijkstra",
    url: "http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html",
    likes: 14,
  },

  {
    id: 3,
    title: "The Best Way to Handle Negative Customer Feedback",
    author: "Aja Frost",
    url: "https://hubspot.com",
    likes: 6,
  },
  {
    id: 1,
    title: "TDD harms architecture",
    author: "Robert C. Martin",
    url: "http://blog.cleancoder.com/uncle-bob/2017/03/03/TDD-Harms-Architecture…",
    likes: 17,
  },
];

let nextId = 4;

export const getBlogs = () => {
  return blogs;
};

export const getBlogById = (id: number) => {
  const blog = blogs.find((b) => b.id === id);
  return blog;
};

export const like = (id: number) => {
  const blog = blogs.find((b) => b.id === id);
  if (blog) {
    blog.likes = blog.likes + 1;
  }
};

export const addBlogs = (
  title: string,
  author: string,
  url: string,
  likes: number,
) => {
  blogs.push({ id: nextId++, title, author, url, likes });
};
