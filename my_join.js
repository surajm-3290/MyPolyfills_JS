Array.prototype.myJoin = function(arr){
    let ind = 0;
    const len = this.length
    for(let i = len; i < len + arr.length; i++){
        this.push(arr[ind]);
        ind++;
    } 
    return this;
}
console.log([12,4,5,3].myJoin([82,5,3]))

