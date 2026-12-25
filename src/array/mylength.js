Array.prototype.mylength =  function(){
    let count = 0;
    for(const ele of this){
        count++;
    }
    return count;
    
}
console.log([1,2,3,4,5,6,7,8].mylength());