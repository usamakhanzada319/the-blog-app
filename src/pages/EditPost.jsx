import React, { useState, useEffect } from "react";
import { Container, Postform } from "../components/index";
import service from "../appwrite/config";
import { useNavigate, useParams } from "react-router-dom";
import { set } from "react-hook-form";

function EditPost() {
  const navigate = useNavigate();
  const { slug } = useParams();
  const [post, setPost] = useState([]);
  useEffect(() => {
    if (slug) {
      service
        .getPost(slug)
        .then((post) => {
          if (post) {
            return setPost(post);
          }
        })
        .catch((error) => {
          console.log("EditPost Page ::", error);
        });
    } else {
      navigate("/");
    }
  }, [slug, navigate]);
  return (
    <div className="py-8">
      <Container>
        <Postform post={post} />
      </Container>
    </div>
  );
}

export default EditPost;
