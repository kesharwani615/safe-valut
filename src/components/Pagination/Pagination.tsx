import React from 'react';
import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdKeyboardArrowRight } from "react-icons/md";

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
}) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const getPaginationRange = () => {
    const delta = 2;
    const range: (number | string)[] = [];

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - delta && i <= currentPage + delta)
      ) {
        range.push(i);
      } else if (
        range.length === 0 ||
        (typeof range[range.length - 1] === 'number' &&
          (range[range.length - 1] as number) !== i - 1)
      ) {
        range.push('...');
      }
    }

    return range;
  };

  if (totalPages <= 1) return null;

  return (
    <nav className='custom-pagination'>
      <ul className="pagination justify-content-center">
        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => onPageChange(currentPage - 1)}>
           <MdKeyboardArrowLeft size={18}/>
          </button>
        </li>

        {getPaginationRange().map((page, idx) => (
          <li
            key={idx}
            className={`page-item ${
              page === currentPage ? 'active' : page === '...' ? 'disabled' : ''
            }`}
          >
            {page === '...' ? (
              <span className="page-link">...</span>
            ) : (
              <button className="page-link" onClick={() => onPageChange(page as number)}>
                {page}
              </button>
            )}
          </li>
        ))}

        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => onPageChange(currentPage + 1)}>
            <MdKeyboardArrowRight size={18}/>
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
