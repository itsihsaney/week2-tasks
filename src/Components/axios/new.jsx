import { useEffect, useState } from "react";
import axios from "axios";

export default function BlogList(){
    const [posts,setPosts] = useState([])
    

    useEffect(()=> {
        axios.get('https://jsonplaceholder.typicode.com/posts')
        .then(res=>setPosts(res.data))
    },[])

    return(
        <div>
            {posts.map((post) => (
                <div key={post.id}>
                    <h1>{post.title}</h1>
                    <p>{post.body}</p>
                </div>
            ))}
        </div>
    )

}

// export default function BlogList(){
//     const [posts, setPosts] = useState([])

//     const API = 'http://localhost:3000/posts'

//     useEffect(()=>{
//         axios.get(`${API}?id=${id}`)
//         .then ((res) => setPosts(res.data))
//     },[])

//     const handleDelete = (id)=> {
//         axios.delete(`${API}/${id}`)
//         .then(()=>{
//             setPosts(posts.filter(p => p.id!==id))
//         })
//     }



//     return (
//         <div>
//             <h2></h2>
//         <ul>
//            {posts.map((post) => (
//             <li key={post.id}>
//                 {post.title} 
//                 <button onClick={()=> handleDelete(post.id)}>
//                 Delete
//                 </button>
//             </li>
//            ))}
//         </ul>
//         </div>
//         )

// }
