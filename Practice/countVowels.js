function countVowels(str)
{
    const vowels="aeiouAEIOU";
    let count=0;
    let vowelList=[];

    for(let char of str)
    {
        if(vowels.includes(char))
        {
            vowelList.push(char);
            count++;
        }
    }
    console.log(vowelList.join(", ")+" ->"+count+"vowels");

}
countVowels("JavaScript");