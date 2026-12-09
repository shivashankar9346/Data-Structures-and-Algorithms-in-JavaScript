function BinarySearch(arr ,target, left , right ){


    if( left > right){
        return -1
    }

    let mid = Math.floor((left + right) / 2);

    if(arr[mid] === target){
        return mid
    }

    if(arr[mid] < target){
          return BinarySearch(arr, target, mid + 1, right);
    }else{
         return BinarySearch(arr, target, left, mid - 1);
    }

}

let arr = [10, 20, 30, 40, 50, 60, 70];

console.log(BinarySearch(arr, 50, 0, arr.length - 1));