function towerOfHanoi(n, soruce,auxiliary,destination){
    
    if(n === 1){
        console.log(soruce, "->",destination);
        return;
    }

    towerOfHanoi(n-1,soruce,destination,auxiliary);

    console.log(soruce,"->",destination);

    towerOfHanoi(n-1,auxiliary,soruce,destination)
    
}

towerOfHanoi(3, "A" , "B" ,"C")