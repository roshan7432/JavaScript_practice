const promise=new Promise((resolve,reject)=>
{
setTimeout(()=>{
    resolve("Work done after 5 Seconds");
},1000);

});
promise.then(msg=>console.log(msg));