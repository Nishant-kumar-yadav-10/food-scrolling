import { useEffect, useState } from "react";

const ImageSlider = () => {
  const [data, setData] = useState([]);
  const [scrolling,setScrolling]=useState(0)
  const handelforward=()=>{
    if(scrolling>=data.length-1){
        setScrolling(0)
    }else{setScrolling(scrolling+1)}
    

  }
  const handelBackward=()=>{
    if(scrolling==0){
        setScrolling(data.length-1)
    }else{setScrolling(scrolling-1)}
    
  }

  useEffect(() => {
    const FetchImage = async () => {
      const response = await fetch("https://dummyjson.com/recipes");
      const data = await response.json();
      setData(data.recipes);
    };

    FetchImage();
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="relative w-[700px] h-[450px] rounded-xl overflow-hidden shadow-2xl">
     {data.map((item, index) => (
  <img
    key={item.id}
    src={item.image}
    alt={item.name}
    className={`absolute top-0 left-0 w-full h-full object-cover ${
      index === scrolling ? "block" : "hidden"
    }`}
  />
))}
    
        <button
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 text-white text-2xl flex items-center justify-center hover:bg-black/80 transition"
          onClick={handelBackward}
        >
          ⏮
        </button>

        <button
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 text-white text-2xl flex items-center justify-center hover:bg-black/80 transition"
          onClick={handelforward}
        >
          ⏩
        </button>
      </div>
    </div>
  );
};

export default ImageSlider;