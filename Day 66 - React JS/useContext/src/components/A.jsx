import B from './B'

const A = () => {
  console.log("A component")

  return (
    <div style={{height:'95%', width:'95%', background:'pink', border:'4px solid #98086b'}}>
      <B/>
    </div>
  )
}

export default A