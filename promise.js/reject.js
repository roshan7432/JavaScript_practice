const promise = new Promise((resolve,reject)=>
{

    setTimeout(()=>
    {
        reject("Reject in 2 Second");
    },2000)
});
promise.catch(err=>console.log(err));