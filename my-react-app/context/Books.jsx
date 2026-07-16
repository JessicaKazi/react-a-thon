import {useState, createContext, useEffect} from 'react'    

// Creates the books 

export const BooksHolder = ({ children }) => {
  const [book, booksSet] = useState([])


// fetch books from the server array 

const fetchBooks = async () => {
        const res = await fetch('http://localhost:3000/books');
        const data = await res.json();
        setBooks(data);
    };  

useEffect(() => { fetchBooks(); }, []);

// create books
 
const createBooks = async () => {
     fetch('http://localhost:3000/books' , {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(booksSet)
    
})
    fetchBooks()
}

// Update books 

const updateBooks = async () => {
   fetch('http://localhost:3000/books' , {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(moreBooks)
})
    fetchBooks()
}

// Delete Books

const removeBooks = async () => {
   fetch('http://localhost:3000/books' , {
        method: 'DELETE',
})
    fetchBooks()
}

return (
        <BooksHolder.Provider value={{books, createBook, updateBook, removeBook }}>
            {children}
        </BooksHolder.Provider>
    );
}

export default BooksHolder