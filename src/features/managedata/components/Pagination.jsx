export default function Pagination({ currentPage, totalPage, onPageChange }) {
  return (
    <div className='mt-4 flex justify-center gap-2'>
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className='rounded border px-3 py-1 disabled:opacity-50'
      >
        Prew
      </button>
      <span className='px-2 py-1'>
        {currentPage} / {totalPage}
      </span>
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPage}
        className='rounded border px-3 py-1 disabled:opacity-50'
      >
        Next
      </button>
    </div>
  );
}
