const displayData=(val)=>{
    // dovuument.getElementBYId(result) - only possible in ID
    result.value+=val
}
const allClear=()=>{
    result.value = ""
}
const deleteLast = ()=>{
    result.value = result.value.slice(0,-1)
}

const calculate=()=>{
      // eval is used to evaluate a string with mathematical expression to a calculated result 
    try{
        result.value = eval(result.value)
    }
    catch(error){
        console.log(error)
        result.value = "Invalid Expression"
    }
}