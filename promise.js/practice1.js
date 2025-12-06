let myPromise = new Promise((resolve,reject)=>
{
    let pizzaReady= false;
    if(pizzaReady)
    {
        resolve("Pizza Is Delivered");
    }
    else
    {
        reject("Pizza is rejected");
    }
}
);

myPromise
.then(result=>console.log(result))
.catch(error=>console.log(error));