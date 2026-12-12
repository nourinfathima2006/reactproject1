import Category from "./Productreg"
function Productreg() {
  
    const options = [
        "Electronics",
        "cosmetics"
    ];

  return (
    <>
      <h1>Add New Product</h1>
      <Category label="Category" option={options}/>
      <br/>
      <label htmlFor="name">Name</label>
      <input type="text" htmlFor="Name"/><br/>
      <input type="submit" value="Save"/>
    </>
  )
}

export default Productreg
