Array.prototype.myAt = function(ind){
    if (ind < 0) ind = this.length + ind;
    if (ind < 0 || ind >= this.length) return undefined;
    let temp = 0;
    for(const ele of this){
        if(temp == ind){
            return ele;
        }
        temp++;
    }
}
