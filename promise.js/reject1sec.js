const p1= new Promise((resolved,reject)=>
{
    setTimeout(()=>
    {
        reject("Reject after 1 sec");
    },1000);
});
p1.catch(err=>console.log(err));