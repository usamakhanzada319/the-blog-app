import React, { useCallback, useEffect } from "react";
import { useSelector } from "react-redux";
import { Button, Select, RTE, Input } from "../index";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import service from "../../appwrite/config.js"; //updatePost CreatePoste
import uploadService from "../../appwrite/uplodeServices.js"; // uploadFile deleteFile
function Postform({ post }) {
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);

  console.log(userData);
  console.log("Post ", post);
  if (!userData) {
    return <div className="py-8 text-center">Loading...</div>;
  }

  const { register, handleSubmit, watch, setValue, getValues, control } =
    useForm({
      title: post?.title || "",
      slug: post?.slug || "",
      content: post?.content || "",
      status: post?.status || "active",
    });
  const submite = async (data) => {
    try {
      if (post) {
        const file = data.image[0]
          ? await uploadService.uploadFile(data.image[0])
          : null;
        if (file) {
          await uploadService.deleteFile(post.featuredImage);
        }

        const dbPost = await service.updatePost(post.$id, {
          ...data,
          featuredImage: file ? file.$id : undefined,
        });
        if (dbPost) {
          navigate(`/post/${dbPost.$id}`);
        }
      } else {
        const file = await uploadService.uploadFile(data.image[0]);
        console.log("Uploaded file:", file); // 👈 Debug
        console.log("File ID:", file?.$id);
        if (file && file.$id) {
          const fileID = file.$id;
          data.featuredImage = fileID;
        }
        const dbPost = await service.createPost({
          title: data.title,
          slug: data.slug,
          content: data.content,
          featuredImage: data.featuredImage,
          status: data.status,
          userId: userData.$id,
        });
        if (dbPost) navigate(`/post/${dbPost.$id}`);
      }
    } catch (error) {
      console.log("Post submition Error ::", error);
    }
  };

  const slugTransform = useCallback((value) => {
    if (value && typeof value === "string") {
      return value
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z0-9]+/g, "-");
    }
    return "";
  }, []);

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title") {
        setValue("slug", slugTransform(value.title), {
          shouldValidate: true,
        });
      }

      return () => subscription.unsubscribe();
    });
  }, [watch, slugTransform, setValue]);

  return (
    <form onSubmit={handleSubmit(submite)} className="flex flex-wrap">
      {console.log("userData from Redux:", userData)}
      {console.log("userData.$id:", userData?.$id)}
      <div className="w-2/3">
        <Input
          label="Title"
          placeholder="Title"
          className="mb-4"
          {...register("title", {
            required: true,
          })}
        />

        <Input
          label="Slug"
          placeholder="Slug"
          className="mb-4"
          {...register("slug", { required: true })}
          onInput={(e) => {
            setValue("slug", slugTransform(e.currentTarget.value), {
              shouldValidate: true,
            });
          }}
        />
        <RTE
          label="content"
          name="content"
          control={control}
          defaultValue={getValues("content")}
        />
      </div>
      <div className="w-1/3 px-2">
        <Input
          label="Featured Image"
          type="file"
          className="mb-4"
          accept="image/png, image/jpg, image/jpeg, image/gif"
          {...register("image", { required: !post })}
        />
        {post &&
          (console.log("post.featuredImage:", post.featuredImage),
          (
            <div className="w-full mb-4">
              <img
                src={uploadService.getFilePreview(post.featuredImage)}
                alt={post.title}
                className="rounded-lg"
              />
            </div>
          ))}

        <Select
          label="Status"
          options={["active", "unactive"]}
          className="mb-4"
          {...register("status", { required: true })}
        />
        <Button
          type="submit"
          bgColor={post ? "bg-green-500" : undefined}
          className="w-full"
        >
          {" "}
          {post ? "Update" : "Submit"}
        </Button>
      </div>
    </form>
  );
}

export default Postform;
