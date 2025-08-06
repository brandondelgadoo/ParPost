import './App.css'
import { useState } from 'react'
import { useRoutes, Link } from 'react-router-dom'
import Home from './pages/Home'
import CreatePost from './pages/CreatePost'
import PostDetail from './pages/PostDetail'
import EditPost from './pages/EditPost'

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  let element = useRoutes([
    {
      path: "/",
      element: <Home searchTerm={searchTerm} />
    },
    {
      path: "/new",
      element: <CreatePost />
    },
    {
      path: "/postDetail/:id",
      element: <PostDetail />
    },
    {
      path: "/edit/:id",
      element: <EditPost />
    }
  ])

  return (
    <div className="app">
      <div className="nav-bar">
        <div className="title-logo">
          <h1>Par Post</h1>
        <img src="https://cdn-icons-png.flaticon.com/512/753/753858.png" alt="" />
        </div>
        <input
          type="text"
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="links">
          <Link to="/"><h3>Home</h3></Link>
          <Link to="/new"><h3>Create Post</h3></Link>
        </div>
      </div>
      <div className="content">
        {element}
      </div>
    </div>
  )
}

export default App
