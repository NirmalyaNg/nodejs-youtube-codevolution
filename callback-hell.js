const fs = require('node:fs');

// Synchronous
// console.log('Start');
// const user = JSON.parse(fs.readFileSync('./data/user.json', { encoding: 'utf8' }));
// const books = JSON.parse(fs.readFileSync('./data/books.json', { encoding: 'utf8' }));
// const authors = JSON.parse(fs.readFileSync('./data/authors.json', { encoding: 'utf8' }));

// const favoriteBook = books.find((book) => book.id === user.favoriteBookId);
// const favoriteBookAuthor = authors.find((author) => author.id === favoriteBook.authorId);

// fs.writeFileSync(
//   './data/result.json',
//   JSON.stringify({ name: favoriteBookAuthor.name, country: favoriteBookAuthor.country }),
//   { encoding: 'utf8' },
// );
// console.log('File written successfully');
// console.log('End');
// Output:
// Start -> File written successfully -> End

// Asynchronous but callback hell
console.log('Start');
fs.readFile('./data/user.json', { encoding: 'utf8' }, (error, data) => {
  if (error) {
    return console.log('Error reading users data');
  }
  const userData = JSON.parse(data);
  fs.readFile('./data/books.json', { encoding: 'utf8' }, (error2, data2) => {
    if (error2) {
      return console.log('Error reading books data');
    }
    const booksData = JSON.parse(data2);
    const favoriteBook = booksData.find((book) => book.id === userData.favoriteBookId);
    fs.readFile('./data/authors.json', { encoding: 'utf8' }, (error3, data3) => {
      if (error3) {
        return console.log('Error reading authors data');
      }
      const authorsData = JSON.parse(data3);
      const favoriteBookAuthor = authorsData.find((author) => author.id === favoriteBook.authorId);
      fs.writeFile(
        './data/result.json',
        JSON.stringify({ name: favoriteBookAuthor.name, country: favoriteBookAuthor.country }),
        { encoding: 'utf8' },
        (error4) => {
          if (error4) {
            return console.log('Error writing to file');
          }
          console.log('File written successfully');
        },
      );
    });
  });
});
console.log('End');
// Output
// Start -> End -> File written successfully
