import './PostGallery.css'
import { useState, useEffect } from 'react'
import { supabase } from '../client'
import Card from '../components/Card'
import LoadingSpinner from '../components/LoadingSpinner'

const PostGallery = (props) => {
  const [posts, setPosts] = useState([])
  const [filteredPosts, setFilteredPosts] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchPosts = async (orderBy, ascending) => {
      setIsLoading(true)
      const { data } = await supabase
        .from('Golf-Posts')
        .select()
        .order(orderBy, { ascending })
      setPosts(data || [])
      setIsLoading(false)
    }

    switch (props.order) {
      case "Most Popular":
        fetchPosts('upvotes', false)
        break
      case "Newest":
        fetchPosts('created_at', false)
        break
      case "Oldest":
        fetchPosts('created_at', true)
        break
      default:
        fetchPosts('upvotes', false)
    }
  }, [props.order])

  useEffect(() => {
    if (!props.searchTerm) {
      setFilteredPosts(posts)
    } else {
      const filtered = posts.filter(post =>
        post.title.toLowerCase().includes(props.searchTerm.toLowerCase()) ||
        (post.text_content && post.text_content.toLowerCase().includes(props.searchTerm.toLowerCase()))
      );
      setFilteredPosts(filtered)
    }
  }, [props.searchTerm, posts])

  return (
    <div className="post-gallery">
      {isLoading ? (
        <LoadingSpinner />
      ) : filteredPosts && filteredPosts.length > 0 ? (
        filteredPosts.map((post) => (
          <Card
            key={post.id}
            id={post.id}
            title={post.title}
            upvotes={post.upvotes}
            time={post.created_at}
          />
        ))
      ) : (
        <h2>{posts.length ? 'No matching posts found' : 'No posts yet 😞'}</h2>
      )}
    </div>
  )
}

export default PostGallery