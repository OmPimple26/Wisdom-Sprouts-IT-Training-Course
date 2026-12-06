const C = ({data, setData}) => {
  console.log("C component")

  return (
    <div style={{height:'80%', width:'80%', background:'#CCCCFF', border:'4px solid #093866'}}>
      
      {
        data.slice(0,10).map((item)=>{
          return(
            <div key={item.id}>
              <h4>{item.title}</h4>
              <button onClick={()=>setData([])}>Click</button>
            </div>
          )
        })
      }
    </div>
  )
}

export default C