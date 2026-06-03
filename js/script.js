//this is a comment
/**
 * This is also a comment
 */

//re-assignment, redeclaration,
//  scope, must be initialized 

//let, const and var (declaring variables in 35)

var student = "Jeremy";
student = "Okumu";//reassigned(Yes)

// printing out the value of student on the console.
console.log('var: ', student);

let course = "HTML";
course = "JavaScript"; //re-assigned(Yes)
console.log('let: ', course);

//permanent 
//const university = "Strathmore University";
university = "USIU"; //re-assigned(No)
console.log('const: ', university); 

//Re-declaration
var student = "Onyango";
console.log('var: ', student);

//let course = "rust programming";
console.log('let: ', course);

//const university = "UoN";
console.log('const: ', university); 

//block - in between curly braces {}
if(true){
    var age = 20;
    let grade = "A";
    const subject = "Chemistry";

    console.log('----Inside block----');
    console.log('var ', age);
    console.log('let ', grade);
    console.log('const ', subject);
}

console.log('----Outside the block----');
console.log('var ', age);
//console.log('let ', grade);
// console.log('const ', subject);