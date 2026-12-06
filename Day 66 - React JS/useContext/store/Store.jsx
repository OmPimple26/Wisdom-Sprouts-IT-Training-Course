import { createContext } from "react"

export const myContext = createContext();

const [data,setData] = useState([]);

  async function getData(){
    try{
      const res = await axios.get("https://jsonplaceholder.typicode.com/posts")
      setData(res.data)
    }catch(error){
      console.log(error)
    }finally{
      console.log("It's done bro")
    }
  }

  useEffect(()=>{
    getData()
  },[])

  console.log(data)
  console.log("App component")

export function Store({children}){
    return(
        <myContext.Provider value={data}>
            {children}
        </myContext.Provider>
    )
}