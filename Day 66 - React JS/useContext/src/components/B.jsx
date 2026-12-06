import C from './C'

const B = ({data, setData}) => {
  console.log("B component")

  return (
    <div style={{height:'90%', width:'90%', background:'purple', border:'4px solid #6d046d'}}>
      <C data={data} setData={setData}/>
    </div>
  )
}

export default B