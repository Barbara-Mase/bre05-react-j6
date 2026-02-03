import {useState, useEffect } from 'react'
import PostCard from "./PostCard.jsx";
import data from "./data.js";

const Blog = (props) => {
    
    
    //Morceau de code useEffect correct
    
    const [blog, setBlog] = useState(null)
    
    useEffect(() => {
        setBlog(data);
        }, []
        )
        
    return (
        <div className="blog-grid">
            {
                data.map((post, index) =>
                    <PostCard key={index} post={post} showPost={props.showPost}/>
                )
            }
        </div>
    );
}

export default Blog;