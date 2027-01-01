type ArticlePaginationProps = {
  page: number;
  pageCount: number;
  hasArticles: boolean;
  onPrevious: () => void;
  onNext: () => void;
};

export function ArticlePagination({
  page,
  pageCount,
  hasArticles,
  onPrevious,
  onNext,
}: ArticlePaginationProps) {
  if (!hasArticles) return null;

  return (
    <nav className="article-pagination" aria-label="Halaman artikel">
      <button type="button" onClick={onPrevious} disabled={page === 1}>
        <span aria-hidden="true">&larr;</span> Sebelumnya
      </button>
      <span aria-live="polite">
        {page} / {pageCount}
      </span>
      <button type="button" onClick={onNext} disabled={page === pageCount}>
        Selanjutnya <span aria-hidden="true">&rarr;</span>
      </button>
    </nav>
  );
}
