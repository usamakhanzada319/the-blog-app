import React, { useState, useEffect } from "react";
import { useNavigate, Link, useParams } from "react-router-dom";
import uploadService from "../appwrite/uplodeServices"; // for File
import { useSelector } from "react-redux";
import parse from "html-react-parser";
import { Button, Container } from "../components/index";
import service from "../appwrite/config";

function PostComponent() {
  const [post, setPost] = useState(null);
  const navigate = useNavigate();
  const { slug } = useParams();
  const userData = useSelector((state) => state.auth.userData);
  const isAuthor = post && userData ? post.userId === userData.$id : false;
  // ✅ Yeh lines add karo
  if (!userData) {
    return <div className="py-8 text-center">Loading user data...</div>;
  }

  // ✅ Yeh bhi add karo - post undefined hai to create mode mein kaam karega
  console.log("userData:", userData);
  console.log("post (may be undefined for create mode):", post);

  useEffect(() => {
    // if (!post?.slug) return;

    if (slug) {
      service
        .getPost(slug)
        .then((post) => {
          if (post) {
            return setPost(post);
          } else {
            navigate("/");
          }
        })
        .catch((error) => {
          console.log("Post Error::", error);
        });
    } else navigate("/");
  }, [slug, navigate]);

  const deletePost = () => {
    if (!post?.$id) return;

    service
      .deletePost(post.$id)
      .then((status) => {
        if (status) {
          uploadService.deleteFile(post.featuredImage);
          navigate("/");
        }
      })
      .catch((error) => {
        console.log("Delete Post ::", error);
      });
  };
  return post ? (
    <div className="py-8">
      <Container>
        <div className="w-full flex justify-center mb-4 relative border-xl p-2">
          <img
            src={uploadService.getFilePreview(post.featuredImage)}
            alt={post.title}
            className="rounded-xl"
          />
          {isAuthor && (
            <div className="absolute top-6 right-6">
              <Link to={`/edit-post/${post.$id}`}>
                <Button bgColor="bg-green-500" className="mr-3">
                  Edit
                </Button>
              </Link>
              <Button
                bgColor="bg-red-500"
                className="mr-3"
                onClick={deletePost}
              >
                Delete
              </Button>
            </div>
          )}
        </div>
        <div className="w-full mb-6">
          <h1 className="font-bold text-2xl">{post.title}</h1>
        </div>
        <div className="browser-css">{parse(post.content)}</div>
      </Container>
    </div>
  ) : null;
}

export default PostComponent;
