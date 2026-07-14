import {BrowserRouter, Routes, Route, Link} from 'react-router-dom'
import './create.jsx'
import './delete.jsx'
import './get.jsx'
import './update.jsx'

function Nav () {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/books">Books</Link>
        <Link to="/about">About</Link>
      </nav>   

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books />} />
        <Route path="/about" element={<About />} /> 
      </Routes>
    </BrowserRouter>
  )
}

export default Nav 