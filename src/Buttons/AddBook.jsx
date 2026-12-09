
import React, { useState } from 'react';

function AddBook() {

    const [books, setBooks] = useState([]);

    function handleAddBook(){
        const newBook = document.getElementById("bookInput").value;
        document.getElementById("bookInput").value = "";

        setBooks(b =>[...b, newBook]);
    }


    function handleRemoveBook(index){
        setBooks(books.filter((_, i) => i !== index));
    }

    return(<div>
        <h2>List of Books</h2>
        <ul>
            {books.map((book, index) => <li key={index}
             onClick={() => handleRemoveBook(index)}>{book}</li>)}
        </ul>
        <input type="text" id="bookInput" placeholder="Enter book name"/>
        <button onClick={handleAddBook}>Add Book</button>
    </div>);


    }

export default AddBook