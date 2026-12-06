import B from './B'

const A = ({data, setData}) => {
  console.log("A component")

  return (
    <div style={{height:'95%', width:'95%', background:'pink', border:'4px solid #98086b'}}>
      <B data={data} setData={setData}/>
    </div>
  )
}

export default A