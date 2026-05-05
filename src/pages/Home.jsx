import React, { useEffect, useState } from "react";
import { Container, PostCard } from "../components/index";
import service from "../appwrite/config";

function Home() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    service
      .getPosts()
      .then((posts) => {
        if (posts) {
          return setPosts(posts.documents);
        }
      })
      .catch((errro) => console.log("Home Error ::", errro));
  }, []);

  if (posts && posts.length === 0) {
    return (
      <div className="w-full py-8 mt-4 text-center">
        <Container>
          <div className="flex flex-wrap">
            <div className="w-full p-2">
              <h1 className="text-2xl font-bold hover: text-gray-500"></h1>
            </div>
          </div>
        </Container>
      </div>
    );
  } else {
    return (
      <div className="w-full py-8">
        <Container>
          <div className="flex flex-wrap">
            {posts.map((post) => (
              <div className="p-2 w-1/4" key={post.$id}>
                <PostCard {...post} />
              </div>
            ))}
          </div>
        </Container>
      </div>
    );
  }
}

export default Home;
