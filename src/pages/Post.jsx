import React from "react";
import { Container } from "../components/index.js";
import PostComponent from "../components/Post.jsx";

function Post() {
  return (
    <div className="py-8">
      <Container>
        <PostComponent />
      </Container>
    </div>
  );
}

export default Post;
