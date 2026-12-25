Array.prototype.mytoString = function(){
    let str;
    for(const ele of this){
        if(str == undefined){
            str = String(ele);
        }else{
            str = `${str},${String(ele)}`;
        }    
    }
    return str;
}

// const finalString = [1,2,4,5,6,7].mytoString();
const finalString = ["he", "she", "they"].mytoString();
console.log(finalString);
console.log(typeof finalString);