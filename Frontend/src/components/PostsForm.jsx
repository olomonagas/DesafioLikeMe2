import { useState } from "react";
import PropTypes from "prop-types";

const PostsForm = ({ addPost }) => {

  const [titulo, setTitulo] = useState("");
  const [img, setImg] = useState("");
  const [descripcion, setDescripcion] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const post = {
      titulo,
      img,
      descripcion,
    };

    addPost(post);

    setTitulo("");
    setImg("");
    setDescripcion("");
  };

  return (
    <div className="card p-3 bg-primary text-white">

      <h5>Agregar post</h5>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-2"
          placeholder="Titulo"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="URL de la imagen"
          value={img}
          onChange={(e) => setImg(e.target.value)}
        />

        <textarea
          className="form-control mb-2"
          placeholder="Descripcion"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />

        <button type="submit" className="btn btn-light w-100">
          Agregar
        </button>

      </form>

    </div>
  );
};

PostsForm.propTypes = {
  addPost: PropTypes.func.isRequired,
};

export default PostsForm;