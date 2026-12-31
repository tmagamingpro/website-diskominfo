import type { ArticleRecord } from "@/lib/types/article";

const articleTitle =
  "Lorem Ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.";
const articleSummary =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.";
const articleContent = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.",
  "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?",
  "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio.",
  "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.",
].join("\n\n");

export const mockArticles: ArticleRecord[] = [
  {
    id: "article-001",
    slug: "informasi-terkini-muara-enim",
    title: articleTitle,
    summary: articleSummary,
    imageUrl: "/images/beranda/samplecarousel3.webp",
    publishedAt: "2026-09-17",
    content: articleContent,
  },
  {
    id: "article-002",
    slug: "kabar-pemerintah-daerah",
    title: articleTitle,
    summary: articleSummary,
    imageUrl: "/images/beranda/samplecarousel1.webp",
    publishedAt: "2026-09-17",
    content: articleContent,
  },
  {
    id: "article-003",
    slug: "layanan-informasi-publik",
    title: articleTitle,
    summary: articleSummary,
    imageUrl: "/images/beranda/samplecarousel2.webp",
    publishedAt: "2026-08-28",
    content: articleContent,
  },
  {
    id: "article-004",
    slug: "kegiatan-kabupaten-muara-enim",
    title: articleTitle,
    summary: articleSummary,
    imageUrl: "/images/beranda/samplecarousel3.webp",
    publishedAt: "2026-08-19",
    content: articleContent,
  },
  {
    id: "article-005",
    slug: "berita-dan-kegiatan-terbaru",
    title: articleTitle,
    summary: articleSummary,
    imageUrl: "/images/beranda/samplecarousel1.webp",
    publishedAt: "2026-08-03",
    content: articleContent,
  },
  {
    id: "article-006",
    slug: "informasi-untuk-masyarakat",
    title: articleTitle,
    summary: articleSummary,
    imageUrl: "/images/beranda/samplecarousel2.webp",
    publishedAt: "2026-07-21",
    content: articleContent,
  },
];
