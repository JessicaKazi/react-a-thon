import { useContext } from 'react';
import { BooksHolder } from '../../context/Books';

export default function Get() {
    const { books } = useContext();
    return <ul>{books.map(b => <li>{b.title} by {b.author}</li>)}</ul>;
}

export default Get