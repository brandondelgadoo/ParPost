import './PostDetail.css'
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../client'
import LoadingSpinner from '../components/LoadingSpinner'

const PostDetail = () => {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [newComment, setNewComment] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchPost = async () => {
      setIsLoading(true)
      const { data } = await supabase
        .from('Golf-Posts')
        .select()
        .eq('id', id)
        .single()
      setPost(data)
      setIsLoading(false)
    }
    fetchPost()
  }, [id])

  const handleAddComment = async (e) => {
    e.preventDefault()
    if (!newComment.trim()) return

    setIsSubmitting(true)

    try {
      const { data, error } = await supabase
        .from('Golf-Posts')
        .update({
          comments: [...(post.comments || []), newComment]
        })
        .eq('id', id)
        .select()
        .single()

      if (error) throw error

      setPost(data)
      setNewComment('')
    } catch (error) {
      console.error('Error adding comment:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleAddComment(e)
    }
  }

  if (isLoading) {
    return (
      <div className="post-detail-loading">
        <LoadingSpinner />
      </div>
    )
  }

  if (!post) return <div>Post not found</div>

  return (
    <div className="post-detail">
      <div className="post-content">
        <h1>{post.title}</h1>
        <p>{post.text_content}</p>
        {post.img_URL && <img src={post.img_URL} alt={post.title} />}
        <p>Upvotes: {post.upvotes}</p>
        <p>Posted: {new Date(post.created_at).toLocaleString()}</p>
      </div>

      <div className="buttons">
        <button
          onClick={async () => {
            const { data, error } = await supabase
              .from('Golf-Posts')
              .update({ upvotes: post.upvotes + 1 })
              .eq('id', post.id)
              .select()
              .single();
            setPost(data);
          }}
        >
          Like post
        </button>

        <Link to={`/edit/${post.id}`}>
          <button>Edit Post</button>
        </Link>
      </div>

      <div className="comments-section">
        <h3>Comments ({post.comments?.length || 0})</h3>
        {post.comments && post.comments.length > 0 ? (
          <ul className="comments-list">
            {post.comments.map((comment, index) => (
              <li key={index} className="comment">
                <p>{comment}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p>No comments yet</p>
        )}

        <form onSubmit={handleAddComment} className="comment-form">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Write your comment..."
            rows={1}
            required
          />
          <button
            type="submit"
            disabled={isSubmitting || !newComment.trim()}
          >
            {isSubmitting ? 'Posting...' : 'Add Comment'}
          </button>
        </form>
      </div>

      <Link to="/" className="back-link">Back to Home</Link>
    </div>
  )
}

export default PostDetail