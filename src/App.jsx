import { useState } from 'react';
import BookList from './components/BookList/BookList';
import BookDetails from './components/BookDetails/BookDetails';
import './App.css';

const API_URL = 'https://potterapi-fedeperin.vercel.app/en/books';

function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  async function buscarLivros() {
    setLoading(true);
    setError('');
    setSearched(true);
    setSelectedBook(null);

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Não foi possível consultar os livros.');
      }

      const data = await response.json();
      setBooks(data);
    } catch (requestError) {
      setBooks([]);
      if (requestError instanceof TypeError) {
        setError(
          'Não foi possível conectar à PotterAPI. Verifique sua conexão e tente novamente.'
        );
      } else if (requestError instanceof Error) {
        setError(requestError.message);
      } else {
        setError('Ocorreu um erro inesperado ao carregar os livros.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app">
      <header className="page-header">
        <p className="eyebrow">Biblioteca mágica</p>
        <h1>Catálogo de Livros — Harry Potter</h1>
        <p className="intro">
          Consulte os livros e escolha um título para ver mais informações.
        </p>
        <button
          className="search-button"
          type="button"
          onClick={buscarLivros}
          disabled={loading}
        >
          Buscar Livros
        </button>
      </header>

      <p className="request-message" role="status" aria-live="polite">
        {loading && 'Carregando livros...'}
        {!loading && error}
        {!loading && !error && searched && books.length === 0 &&
          'Nenhum livro encontrado.'}
      </p>

      <div className="catalog">
        <section className="list-panel" aria-labelledby="book-list-heading">
          <h2 id="book-list-heading">Livros</h2>
          {books.length > 0 && (
            <BookList books={books} onSelectBook={setSelectedBook} />
          )}
        </section>

        <section className="details-panel" aria-labelledby="details-heading">
          <h2 id="details-heading">Detalhes do livro</h2>
          <BookDetails book={selectedBook} />
        </section>
      </div>
    </main>
  );
}

export default App;
