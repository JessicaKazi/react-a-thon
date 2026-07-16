import { useContext } from 'react';
// import { userBooks } from '../../context/Books';

export default function Delete() {
    const { books, removeBookBook } = useContext();
    return <ul>{books.map(b => <li onClick={() => removeBook}>{b.title} (Delete)</li>)}</ul>;
}