import C from './C'

const B = () => {
  console.log("B component")

  return (
    <div style={{height:'90%', width:'90%', background:'purple', border:'4px solid #6d046d'}}>
      <C/>
    </div>
  )
}

export default B