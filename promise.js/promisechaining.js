new Promise((resolve)=>
{
    resolve("Step 1 Completed");
})
.then(msg=>{
    console.log(msg);
    return "Step 2 Complete";
})
.then(msg=>{
    console.log(msg)
    return "Step 3 COmplete";
})
.then(msg=>console.log(msg));