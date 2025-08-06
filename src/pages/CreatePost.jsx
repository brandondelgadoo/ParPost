import './CreatePost.css'
import { useState } from 'react'
import { supabase } from '../client'

const CreatePost = () => {
  const [post, setPost] = useState({ title: "", text_content: "", img_URL: "" })

  const handleChange = (event) => {
    const { name, value } = event.target
    setPost((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleCreatePost = async (event) => {
    event.preventDefault()
    await supabase
      .from('Golf-Posts')
      .insert({ title: post.title, text_content: post.text_content, img_URL: post.img_URL })
      .select()
    window.location = "/"
  }

  return (
    <div className="create-post">
      <h2>Create New Post</h2>
      <form>
        <input type="text" id="title" name="title" placeholder="Post Title" onChange={handleChange} /> <br />
        <input type="text" id="text_content" name="text_content" placeholder="Content (Optional)" onChange={handleChange} /> <br />
        <input type="text" id="img_URL" name="img_URL" placeholder="Image URL (Optional)" onChange={handleChange} /> <br />
        <input type="submit" value="Create Post" onClick={handleCreatePost} />
      </form>
    </div>
  )
}

export default CreatePost