import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav>
            <Link to="/">View Books</Link>
            <Link to="/create">Add Book</Link>
            <Link to="/update">Update</Link> 
            <Link to="/delete">Remove</Link>
        </nav>
    );
}

export default Navbar;