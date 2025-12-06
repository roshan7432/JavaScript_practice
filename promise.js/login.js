function loginUser(username,password)
{
    return new Promise((resolve,reject)=>
    {
         if(username==='admin' && password==='123')
         {
            resolve("Login Successfully");
         }
         else
         {
            reject("Incorrect Username or Password");
         }
    });
}
loginUser("admin","123")
    .then(msg=>console.log(msg))
    .catch(err=>console.log(err));
