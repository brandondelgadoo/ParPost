import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '../client'
import './EditPost.css'

const EditPost = () => {
  const { id } = useParams()
  const [post, setPost] = useState({ title: "", text_content: "", img_URL: "" })

  useEffect(() => {
    const fetchPost = async () => {
      const { data, error } = await supabase
        .from('Golf-Posts')
        .select('*')
        .eq('id', id)
        .single()
      if (data) setPost(data)
    }
    fetchPost()
  }, [id])

  const handleChange = (event) => {
    const { name, value } = event.target
    setPost((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleEditPost = async (event) => {
    event.preventDefault()
    await supabase
      .from('Golf-Posts')
      .update({ title: post.title, text_content: post.text_content, img_URL: post.img_URL })
      .eq('id', id)
    window.location = "/"
  }

  const handleDeletePost = async () => {
    await supabase
      .from('Golf-Posts')
      .delete()
      .eq('id', id)
    window.location = "/"
  }

  return (
    <div className="edit-post">
      <h2>Edit Post</h2>
      <form>
        <input type="text" id="title" name="title" placeholder="Post Title" value={post.title} onChange={handleChange} /> <br />
        <input type="text" id="text_content" name="text_content" placeholder="Content (Optional)" value={post.text_content} onChange={handleChange} /> <br />
        <input type="text" id="img_URL" name="img_URL" placeholder="Image URL (Optional)" value={post.img_URL} onChange={handleChange} /> <br />
        <input type="submit" value="Save Changes" onClick={handleEditPost} />
        <input type="button" value="Delete Post" onClick={handleDeletePost} />
      </form>
    </div>
  )
}

export default EditPost