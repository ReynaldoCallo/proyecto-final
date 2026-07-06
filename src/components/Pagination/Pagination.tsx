import Button from '../Button/Button';

function Pagination({ page, totalPages, onPageChange }: { page: number; totalPages: number; onPageChange: (page: number) => void }) {
  return (
    <div className="pagination">
      {Array.from({ length: totalPages }, (_, index) => index + 1).map((item) => (
        <Button key={item} variant={item === page ? 'primary' : 'secondary'} onClick={() => onPageChange(item)}>
          {item}
        </Button>
      ))}
    </div>
  );
}

export default Pagination;
