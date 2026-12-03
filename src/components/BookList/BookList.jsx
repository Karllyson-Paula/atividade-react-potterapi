import BookItem from '../BookItem/BookItem';
import './BookList.css';

function BookList({ books, onSelectBook }) {
  return (
    <ul className="book-list">
      {books.map((book) => (
        <BookItem
          key={book.number}
          book={book}
          onSelectBook={onSelectBook}
        />
      ))}
    </ul>
  );
}

export default BookList;
