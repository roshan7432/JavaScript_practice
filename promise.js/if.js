function checkNum(num)
{
    return new Promise((resolve,reject)=>
    {
       if(num>0)
       {
        resolve("Positive Number");
       }
       else
       {
        reject("Negative Number");
       }
    });
}
checkNum(-7)
.then(console.log)
.catch(console.log);