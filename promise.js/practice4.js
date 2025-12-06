function checkEvenOdd(num)
{
    return new Promise((resolve,reject)=>
    {
        if(num%2===0)
        {
            resolve("Even Number");
        }
        else
        {
            reject("Odd number");
        }

    });
}
checkEvenOdd(11)
.then(msg=>console.log(msg))
.catch(err=>console.log(err));