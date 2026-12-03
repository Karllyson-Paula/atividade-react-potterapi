import getReleaseYear from '../../utils/getReleaseYear';
import './BookDetails.css';

function BookDetails({ book }) {
  if (!book) {
    return (
      <p className="details-placeholder">
        Selecione um livro para visualizar os detalhes.
      </p>
    );
  }

  return (
    <article className="book-details">
      <div className="book-cover">
        {book.cover ? (
          <img src={book.cover} alt={`Capa do livro ${book.title}`} />
        ) : (
          <div className="cover-placeholder">Capa indisponível</div>
        )}
      </div>

      <div className="book-information">
        <h3>{book.title}</h3>
        <p>
          <strong>Ano de publicação:</strong>{' '}
          {getReleaseYear(book.releaseDate)}
        </p>
        <p className="book-description">
          {book.description || 'Descrição não disponível.'}
        </p>
        <p>
          <strong>Número de páginas:</strong> {book.pages ?? 'Não informado'}
        </p>
      </div>
    </article>
  );
}

export default BookDetails;
