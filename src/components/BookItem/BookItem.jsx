import getReleaseYear from '../../utils/getReleaseYear';
import './BookItem.css';

function BookItem({ book, onSelectBook }) {
  return (
    <li className="book-item">
      <button type="button" onClick={() => onSelectBook(book)}>
        <span className="book-item-title">{book.title}</span>
        <span className="book-item-year">
          {getReleaseYear(book.releaseDate)}
        </span>
      </button>
    </li>
  );
}

export default BookItem;
