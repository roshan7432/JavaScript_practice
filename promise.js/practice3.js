const p1 = new Promise((resolved,reject)=>
{
   setTimeout(()=>
{
    resolved("Completed after 3 seconds");
},3000);
});

p1.then(msg=>console.log(msg));