// class Point{
//     constructor(x,y){
//         this.x = x;
//         this.y = y;
//     }
//     get(x){
//         return this.x;
//     }
//     get(y){
//         return this.y;
//     }

//     // -----------bad way-----------//
//     distance(p1,p2){
//         const dist = Math.sqrt((p2.x - p1.x)**2 + (p2.y - p1.y)**2);
//         return dist;
//     }
//     // -------------better way --------//
//     distance1(p){
//         const dist = Math.sqrt((this.x - p.x)**2 + (this.y - p.y)**2);
//         return dist;
//     }
//     static distance2(p1,p2){
//         const dist = Math.sqrt((p2.x - p1.x)**2 + (p2.y - p1.y)**2);
//         return dist;
//     }
// }

// const p1 = new Point(3,2);
// const p2 = new Point(3,4);

// console.log(p1.distance(p1,p2));
// console.log(p1.distance1(p2));
// console.log(Point.distance2(p1,p2));



//------------------------------getter and setter method-------------//

class Point{
    constructor(x,y){
        this.x = x;
        this.y = y;
    }
    get(x){
        return this.x;
    }
    get gety(){
        return this.y;// getter method
    }

    set setx(newx){
        this.x = newx;// setter method
    }

}

const p1 = new Point(3,2);
const p2 = new Point(3,4);

console.log(p1.gety);
console.log(p1);
p1.setx = 5;
console.log(p1);
console.log(p1.get(2));
