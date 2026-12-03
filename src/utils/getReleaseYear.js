function getReleaseYear(releaseDate) {
  const year = releaseDate?.match(/\b\d{4}\b/);
  return year ? year[0] : 'Ano não informado';
}

export default getReleaseYear;
