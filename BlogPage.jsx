import React, { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Header from "../components/Header";
import BlogDetails from "../components/BlogDetails";
import { baseUrl } from "../baseUrl";

const BlogPage = () => {
  const [blog, setBlog] = useState(null);
  const [relatedblog, setRelatedblog] = useState([]);
  const location = useLocation();
  const navigation = useNavigate();
  const { loading, setLoading } = useContext(AppContext);
  const blogId = location.pathname.split("/").at(-1);
  const newBaseUrl = "https://codehelp-apis.vercel.app/api/";

  async function fetchRelatedBlogs() {
    setLoading(true);
    let url = `${newBaseUrl}get-blog?blogId=${blogId}`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      setBlog(data.blog);
      setRelatedblog(data.relatedBlogs);
    } catch (err) {
      console.log(err);
      setBlog(null);
      setRelatedblog([]);
    }
    setLoading(false);
  }

  useEffect(() => {
    if (blogId) {
      fetchRelatedBlogs();
    }
  }, [location.pathname]);

  return (
    <div className="flex flex-col mt-20 mb-12  max-w-[860px] ">
      <Header />
      <div className="font-bold text-xl ml-96">
        <button onClick={() => navigation(-1)}>Back</button>
      </div>
      <div className=" items-center ml-96">
        {loading ? (
          <p className="font-bold text-3xl justify-center items-center mt-40">Loading...</p>
        ) : blog ? (
          <div className="">
            <BlogDetails post={blog}  />
            <h2 className="font-bold">Releated Blogs</h2>
            {relatedblog.map((post) => (
              <div key={post.id} >
                <BlogDetails post={post} />
              </div>
            ))}
          </div>
        ) : (
          <p >No Blog Found</p>
        )}
      </div>
    </div>
  );
};

export default BlogPage;
