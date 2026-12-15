// Write a function to sort the given array nums in ascending order


const selectionSort = (arr)=>{
    let n = arr.length;

    for(let i =0 ; i<n-1 ; i++){
        let minIndex = i
        for(let j = i +1  ; j<n ; j++){

            if(arr[j]<arr[minIndex]){
                minIndex= j ;
            }

        }

        if(minIndex !== i){
            [arr[i],arr[minIndex]] = [arr[minIndex],arr[i]]
        }
    }
    return arr
}
console.log(selectionSort([4,2,7,4,9,6,1]));



// Time complexity = O(n^2)
// Space complexity = O(1)