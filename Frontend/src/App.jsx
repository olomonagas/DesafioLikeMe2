import { useEffect, useState } from "react";
import PostsForm from "./components/PostsForm";
import Post from "./components/Post";

const App = () => {

  const [posts, setPosts] = useState([]);

  const getPosts = async () => {
    const res = await fetch("http://localhost:5000/posts");
    const data = await res.json();
    setPosts(data);
  };

  useEffect(() => {
    getPosts();
  }, []);

  const addPost = async (post) => {
    await fetch("http://localhost:5000/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(post),
    });

    getPosts();
  };

  const deletePost = async (id) => {
    await fetch(`http://localhost:5000/posts/${id}`, {
      method: "DELETE",
    });

    getPosts();
  };

  const likePost = async (post) => {

    const updatedPost = {
      titulo: post.titulo,
      img: post.img,
      descripcion: post.descripcion,
      likes: (post.likes || 0) + 1
    };

    await fetch(`http://localhost:5000/posts/${post.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedPost)
    });

    getPosts();
  };

const editPost = async (post) => {

  const nuevoTitulo = prompt("Nuevo titulo:", post.titulo);
  const nuevaImg = prompt("Nueva URL de imagen:", post.img);
  const nuevaDescripcion = prompt("Nueva descripcion:", post.descripcion);

  const updatedPost = {
    titulo: nuevoTitulo || post.titulo,
    img: nuevaImg || post.img,
    descripcion: nuevaDescripcion || post.descripcion,
    likes: post.likes
  };

  await fetch(`http://localhost:5000/posts/${post.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(updatedPost)
  });

  getPosts();
};

// const editPost = async (post) => {

//   const nuevoTitulo = prompt("Nuevo titulo:", post.titulo);
//   const nuevaImg = prompt("Nueva URL de imagen:", post.img);
//   const nuevaDescripcion = prompt("Nueva descripcion:", post.descripcion);

//   if (!nuevoTitulo || !nuevaImg || !nuevaDescripcion) return;

//   const updatedPost = {
//     titulo: nuevoTitulo,
//     img: nuevaImg,
//     descripcion: nuevaDescripcion,
//     likes: post.likes
//   };

//   await fetch(`http://localhost:5000/posts/${post.id}`, {
//     method: "PUT",
//     headers: {
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify(updatedPost)
//   });

//   getPosts();
// };

  // const editPost = async (post) => {

  //   const nuevoTitulo = prompt("Nuevo titulo:", post.titulo);

  //   if (!nuevoTitulo) return;

  //   const updatedPost = {
  //     titulo: nuevoTitulo,
  //     img: post.img,
  //     descripcion: post.descripcion,
  //     likes: post.likes
  //   };

  //   await fetch(`http://localhost:5000/posts/${post.id}`, {
  //     method: "PUT",
  //     headers: {
  //       "Content-Type": "application/json"
  //     },
  //     body: JSON.stringify(updatedPost)
  //   });

  //   getPosts();
  // };

  return (
  <div className="container mt-5">

    <h1 className="text-center">📷 Like Me 📷</h1>

    {/* FILA 1: Formulario + Post grande */}
    <div className="row mt-4">

      {/* Formulario */}
      <div className="col-4">
        <PostsForm addPost={addPost} />
      </div>

      {/* Post grande */}
      <div className="col-8 d-flex justify-content-start">
        {posts.length > 0 && (
          <div className="card mb-4" style={{ width: "18rem" }}>
            <img
              src={posts[0].img}
              className="card-img-top"
              alt={posts[0].titulo}
            />

            <div className="card-body">
              <h5>{posts[0].titulo}</h5>
              <p>{posts[0].descripcion}</p>

              <div className="d-flex justify-content-between">

                <span
                  style={{ cursor: "pointer" }}
                  onClick={() => likePost(posts[0])}
                >
                  ❤️ {posts[0].likes || 0}
                </span>

                <span
                  style={{ cursor: "pointer", color: "red" }}
                  onClick={() => deletePost(posts[0].id)}
                >
                  ❌
                </span>

              </div>
            </div>
          </div>
        )}
      </div>

    </div>

    {/* FILA 2: LISTADO DE POSTS */}
    <div className="row mt-3">

      <div className="col-7">

        {posts.slice(1).map((post) => (
          <Post
            key={post.id}
            post={post}
            deletePost={deletePost}
            likePost={likePost}
            editPost={editPost}
          />
        ))}

      </div>

    </div>

  </div>
);
};

export default App;