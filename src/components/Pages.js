export const Pages = ({ setPageSize, setCurrentPage, lastPage, currentPage }) => {
  const handleNext = () => {
    setCurrentPage((prev) => prev + 1);
  };
  const handlePrev = () => {
    setCurrentPage((prev) => prev - 1);
  };
  const handleClick = (page) => {
    console.log("page", page);
    setCurrentPage(page);
  };
  const handleChange=(e)=>{
    console.log(e.target.value)
    setPageSize(Number(e.target.value));
  }
  return (
    <div className="pages">
      <div>
        <label>Page Size</label>
        <select onChange={handleChange}>
          <option value="10">10</option>
          <option value="15">15</option>
          <option value="20">20</option>
        </select>
      </div>
      <button disabled={currentPage == 0} onClick={handlePrev}>
        Prev
      </button>
      {[...Array(lastPage)].keys().map((p, index) => (
        <span
          onClick={() => handleClick(p)}
          key={index}
          className={p == currentPage ? "active" : ""}
        >
          {p + 1}
        </span>
      ))}
      <button disabled={currentPage == lastPage-1} onClick={handleNext}>
        Next
      </button>
    </div>
  );
};
