import { useState } from 'react'
import './Home.css'
import PostGallery from './PostGallery'

const Home = ({ searchTerm }) => {
  const [order, setOrder] = useState("Most Popular")

  return (
    <div className="home-page">
      <div className="sorters">
        Order by: <button onClick={() => setOrder("Most Popular")}>Most Popular</button> <button onClick={() => setOrder("Newest")}>Newest</button> <button onClick={() => setOrder("Oldest")}>Oldest</button>
      </div>
      <div className="posts">
        <PostGallery
          order={order}
          searchTerm={searchTerm}
        />
      </div>
    </div>
  )
}

export default Home