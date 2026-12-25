Array.prototype.mypop = function(callback){
    if(this.length === 0){
        return undefined;
    }
    const lastElement = this[this.length - 1];
    this.length = this.length - 1;
    if(callback){
        callback(lastElement);
    }
    return lastElement;
    
}