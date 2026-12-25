Array.prototype.myat = function(ind){
    if(ind >= this.length ){
        return RangeError;
    }
    let temp = 0;
    for(const ele of this){
        if(temp == ind){
            return ele;
        }
        temp++;
    }
}

const arr = [1,2,3,4,5,6,7];
console.log(arr.myat(7));