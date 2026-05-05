import React, { useState, useEffect } from "react";
import service from "../appwrite/config";
import { Container, PostCard } from "../components/index";

function Allpost() {
  const [posts, setPost] = useState([]);
  useEffect(() => {
    service
      .getPosts([])
      .then((posts) => {
        if (posts) {
          return setPost(posts.documents);
        }
      })
      .catch((error) => {
        console.log("All post ::", error);
      });
  }, []);
  return (
    <div className="w-full py-8">
      <Container>
        <div className="flex flex-wrap">
          {posts.map((post) => (
            <div className="p-2 w-1/4" key={post.$id}>
              {<PostCard {...post} />}
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default Allpost;
