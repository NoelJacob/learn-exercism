//
// This is only a SKELETON file for the 'Darts' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const score = (x,y) => {
let r=Math.sqrt(Math.pow(x,2)+Math.pow(y,2))
let k=0
console.log("r=",r)
if (r<=10 && r>5) {
  k=1
}
else if (r<=5 && r>1) {
  k=5
}
else if (r<=1 && r>=0) {
  k=10
}
console.log("k=",k)
return k
};
