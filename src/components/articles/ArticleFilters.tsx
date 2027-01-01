import { Icon } from "@/components/ui/Icon";

type ArticleFiltersProps = {
  query: string;
  date: string;
  onQueryChange: (value: string) => void;
  onDateChange: (value: string) => void;
};

export function ArticleFilters({
  query,
  date,
  onQueryChange,
  onDateChange,
}: ArticleFiltersProps) {
  return (
    <div className="article-filters">
      <label className="article-search">
        <Icon name="search" size={24} />
        <span className="sr-only">Cari artikel</span>
        <input
          type="search"
          placeholder="Cari Artikel"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </label>
      <label className="article-date-filter">
        <span className="sr-only">Filter tanggal artikel</span>
        <Icon name="calendar" size={24} />
        <input
          type="date"
          aria-label="Pilih tanggal rilis artikel"
          value={date}
          onChange={(event) => onDateChange(event.target.value)}
        />
      </label>
    </div>
  );
}
