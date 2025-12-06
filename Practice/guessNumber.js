function guessNumber(userguess)
{
    const random =Math.floor(Math.random()*10)+1;

    console.log("Computer Number : ",random);
    console.log("Your Guess : ",userguess);

    if(userguess==random)
    {
        console.log("You Guess Right!!!");
    }
    else
    {
        console.log("Wrong Guess!!!");
    }
   
}
 guessNumber(8);