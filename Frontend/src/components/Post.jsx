import PropTypes from "prop-types";

const Post = ({ post, deletePost, likePost, editPost }) => {
  return (

    <div className="d-flex align-items-center border-bottom py-2">

      {/* imagen */}
      <img
        src={post.img}
        alt={post.titulo}
        style={{
          width: "60px",
          height: "60px",
          objectFit: "cover",
          marginRight: "15px",
          borderRadius: "4px"
        }}
      />

      {/* titulo */}
      <div className="flex-grow-1">
        {post.titulo}
      </div>

      {/* likes */}
      <div
        style={{ cursor: "pointer", marginRight: "20px" }}
        onClick={() => likePost(post)}
      >
        ❤️ {post.likes || 0}
      </div>

      {/* editar */}
      <button
        className="btn btn-sm btn-warning me-2"
        onClick={() => editPost(post)}
      >
        Editar
      </button>

      {/* eliminar */}
      <span
        style={{ cursor: "pointer", color: "red", fontSize: "18px" }}
        onClick={() => deletePost(post.id)}
      >
        ❌
      </span>

    </div>

  );
};

Post.propTypes = {
  post: PropTypes.object.isRequired,
  deletePost: PropTypes.func.isRequired,
  likePost: PropTypes.func.isRequired,
  editPost: PropTypes.func.isRequired
};

export default Post;