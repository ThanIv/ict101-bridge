import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';
import { useState } from 'react';
import { TableItem } from '@site/src/types';

// Utility function to split objective into bullet points
const formatDescription = (objective: string): string[] => {
  // Split by sentences (using period and optional whitespace) or customize as needed
  return objective.split(/[.!?]\s+/).filter(point => point.trim() !== '');
};

const ITEMS_PER_PAGE = 10;

export function Table({ tableContents }: { tableContents: TableItem[] }) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(tableContents.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentContents = tableContents.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <section className={styles.features}>
      <div className="container">
        <Heading as="h2" className="text--center">Our Conents</Heading>
        <div className="table-responsive">
          <table className={clsx('table', styles.contentTable)}>
            <thead>
              <tr>
                <th>ល.រ</th>
                <th>ចំណងជើង</th>
                <th>ការពិពណ៌នា</th>
                <th>ផ្សេងៗ</th>
              </tr>
            </thead>
            <tbody>
              {currentContents.map((tableContent, index) => (
                <tr key={index}>
                  <td>{startIndex + index + 1}</td>
                  <td>
                    <a
                      //href={`/courses/${course.title.toLowerCase().replace(/\s+/g, '-')}`} // Dynamic URL, adjust as needed
                      href={tableContent.url}
                      className={styles.contentLink}
                      title={tableContent.title}
                    >
                      {tableContent.title}
                    </a>
                  </td>
                  <td>
                    <ul className={styles.desciptionList}>
                      {formatDescription(tableContent.desciption).map((point, idx) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>
                  </td>
                  <td>{tableContent.tag}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {totalPages > 1 && (
          <div className={clsx('pagination', styles.pagination)}>
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className={clsx('button button--secondary', styles.paginationButton)}
            >
              Previous
            </button>
            <span className={styles.pageInfo}>
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className={clsx('button button--secondary', styles.paginationButton)}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </section>
  );

}
