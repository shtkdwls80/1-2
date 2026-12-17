// 제어 컴포넌트: 값은 부모(state)가 갖고, 이 컴포넌트는 이벤트만 올려보낸다 (상태 끌어올리기).
export default function SearchBar({ keyword, onKeywordChange, sort, onSortChange }) {
  return (
    <div className="search-bar">
      <input
        type="search"
        placeholder="제목 또는 저자 검색"
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
      />
      <select value={sort} onChange={(e) => onSortChange(e.target.value)}>
        <option value="latest">최신순</option>
        <option value="rating">별점 높은순</option>
      </select>
    </div>
  );
}
