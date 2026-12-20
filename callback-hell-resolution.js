const fs = require('node:fs/promises');

async function main() {
  try {
    const userData = JSON.parse(await fs.readFile('./data/user.json', { encoding: 'utf8' }));
    const booksData = JSON.parse(await fs.readFile('./data/books.json', { encoding: 'utf8' }));
    const favoriteBook = booksData.find((book) => book.id === userData.favoriteBookId);
    const authorsData = JSON.parse(await fs.readFile('./data/authors.json', { encoding: 'utf8' }));
    const favoriteBookAuthor = authorsData.find((author) => author.id === favoriteBook.authorId);

    await fs.writeFile(
      './data/result.json',
      JSON.stringify({ name: favoriteBookAuthor.name, country: favoriteBookAuthor.country }),
      { encoding: 'utf8' },
    );
    console.log('File written successfully');
  } catch (error) {
    console.log('Error occured: ', error.message);
  }
}
console.log('Start');
console.log(main());
console.log('End');
// Output
// Start -> End -> File written successfully
