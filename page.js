"use client"


export default function Home() {
  const handleClick = async () =>{
    let data = {
      name : "Sachin",
      role : " Coder"

    }
    let a = await fetch("/api/add",{
      method:"POST", headers:{
        "Content-Type":"application/json",
      },
      body:JSON.stringify(data)
    })
  }

  return (
    <div>
      <p  className="text-xl font-bold ">Next.js Api routes demo</p>
<button onClick={handleClick}>Click Me</button>
    </div>
  );
}
