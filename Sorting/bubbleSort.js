// Write a function to sort the given array nums in ascending order


const bubbleSort = (arr)=>{

    const n = arr.length

    for(let i =0 ; i < n; i++){
        for(let j =0 ; j < n - i -1; j++){
            if(arr[j] > arr[j+1]){
                [arr[j],arr[j+1]] = [ arr[j+1], arr[j]]
            }
        }
    }
    return arr
}

console.log(bubbleSort([5,2,7,4,9,5]));


// Best time complexity = O(n);
// Worst Time Complexity = O(n^2)


//Spcae Complexity = O(1)