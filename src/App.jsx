import { useState, useEffect } from 'react'
import './App.css'
import axios from 'axios';
function App() {
  var [booksdata, setbookdata] = useState([]);
  var getData = async () => {
    var req = await axios.get('https://www.dbooks.org/api/recent');
    console.log(req.data.books);
    setbookdata(req.data.books);
  }
  useEffect(() => {
    getData()

  }, []);
  return (
    <div className='main'>
      <h1>BOOK STORE</h1>
      <div className='header'>
        <img src="src/assets/book.png" alt="img" />
        <h2>bookstore</h2>
        <ul className='nav nav-tabs' >
          <li className="nav-item"> <a className="nav-link active" aria-current="page" href="#"> Home </a></li>
          <li className="nav-item"><a className="nav-link" href="#">About us</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Contact</a></li>
          <li className="nav-item" ><a className="nav-link" href="#">Shop</a></li>
        </ul>
      </div>
      <div className='container'>
        <h2>Find the book</h2>
        <h3>You've been looking for</h3>
        <div className='search-box'>
          <input type="text" placeholder='Search by the title' />
          <i className="bi bi-search search-icon"></i>
          <button className='search-btn'>
            Search
          </button>
        </div>
      </div>

      <div className='book-container'>

        {booksdata.map((e, index) => {

          return (
            <div className='books' key={index}>
              <img src={e.image} />
              <p>{e.title}</p>
              <p>{e.subtitle}</p>
              <p>{e.authors}</p>
            </div>
          )

        })}

      </div>
    </div>
  )
}




export default App
