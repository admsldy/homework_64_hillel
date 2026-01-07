const books = [
    {
        id: 1,
        title: 'First book',
        author: 'Author 1',
        description: 'description of the book',
        price: 250
    },
    {
        id: 2,
        title: 'Second book',
        author: 'Author 2',
        description: 'description of the book',
        price: 300
    }

];



const getBooksHandler = (req, res) => {
    res.render('ejs/books.ejs', {
        title: 'Books',
        books: books,
    });
};

const postBooksHandler = (req, res) => {
    if (!req.body?.title) {
        return res.status(400).send('Bad Request');
    }

    res.status(201).send('Post books route');
};

const getBookByIdHandler = (req, res) => {
    const bookId = Number(req.params.bookId);
    const book = books.find(a => a.id === bookId);

    if (!book) {
        return res.status(404).send('Book not found');
    }

    res.render('ejs/book-details.ejs', {
        title: 'Book details',
        book: book,
    });
};

const putBookByIdHandler = (req, res) => {
    const { bookId } = req.params;
    if (bookId === 'non-existent-id') {
        return res.status(404).send('Not Found');
    }

    if (!req.body?.title) {
        return res.status(400).send('Bad Request');
    }

    res.status(200).send(`Put book by Id route: ${bookId}`);
};

const deleteBookByIdHandler = (req, res) => {
    const { bookId } = req.params;
    if (bookId === 'non-existent-id') {
        return res.status(404).send('Not Found');
    }

    res.status(204).send();
};

export {
    getBooksHandler,
    postBooksHandler,
    getBookByIdHandler,
    putBookByIdHandler,
    deleteBookByIdHandler
}