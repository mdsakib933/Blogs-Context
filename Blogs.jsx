// import { useContext } from "react";
// import { AppContext } from "../context/AppContext";
// import BlogDetails from "./BlogDetails";
// export default function Blogs() {
//   const { posts, loading } = useContext(AppContext);

//   return (
//     <div className="flex flex-col gap-y-10 my-4 ">
//       {loading ? (
//         <div className="min-h-[80vh] w-full flex justify-center items-center">
//           <p className="text-center font-bold text-3xl">Loading</p>
//         </div>
//       ) : posts.length === 0 ? (
//         <div className="min-h-[80vh] w-full flex justify-center items-center">
//           <p className="text-center font-bold text-3xl">No Blogs Found !</p>
//         </div>
//       ) : (
//         posts.map((post) => (
//           <BlogDetails key={post.id} post={post} />
//         ))
//       )}
//     </div>
//   );
// }





import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import BlogDetails from "./BlogDetails";



export default function  Blogs () {

   //consume
   const {posts, loading} = useContext(AppContext);
 //  console.log("Printing inside blogs component");
 //  console.log(posts);

     return(
        <div className="flex flex-col  my-4  mt-16 mb-16 w-11/12 max-w-[560px]">
         {
            loading ?  (
           <div className="min-h-[80vh] w-full flex justify-center items-center">
          <p className="text-center font-bold text-3xl">Loading </p>
          </div>
          ): posts.length === 0 ? (
              <div className="min-h-[80vh] w-full flex justify-center items-center">
          <p className="text-center font-bold text-3xl"> No Blogs Found !</p>
          </div>
          ) : (  
               posts.map( (post) => (

             <BlogDetails key={post.id} post={post}/>
               ))
                  

            )}

        </div>
     )
}

