import {useState, createContext, useContext, useEffect} from 'react'
import {books} from './server.js'
const userBooks = createcontext()     


// Creates the books 

export const booksHolder = ({ userBooks }) => {
  const [book, booksSet] = useState([])
  const [moreBooks, lessBooks] = useState(false)
  const [noBooks, yesBooks] = useState(null)
}

// fetch books from the server array 

const fetchBooks = async () => {
    try {
     const library = fetch("http://localhost:3000/books")
        method: "POST";
        headers: {'Content-Type:' 'application/json'};
        body: {}
    }
    catch {

    }
}

// Update books 

const updateBooks = async () => {
    
}