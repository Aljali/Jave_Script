// ==============================================
// TASK 1: Collect Student Information
// ==============================================

// 1. Ask for student name, class, and marks for 5 subjects
// 2. Store all information in variables

// ask for student name
//  your code here
let name1=prompt("Enter your name 1");
let name2=prompt("Enter your name 2");
let name3=prompt("Enter your name 3");
let name4=prompt("Enter your name 4");
let name5=prompt("Enter your name 5");


// ask for class
//  your code here
let class1=prompt("Enter your class 1");
let class2=prompt("Enter your class 2");
let class3=prompt("Enter your class 3");
let class4=prompt("Enter your class 4");
let class5=prompt("Enter your class 5");


// ask for the marks of 5 subjects
//  your code here for each subject mark
let mark1=Number(prompt("Enter your mark 1"));
let mark2=Number(prompt("Enter your mark 2"));
let mark3=Number(prompt("Enter your mark 3"));
let mark4=Number(prompt("Enter your mark 4"));
let mark5=Number(prompt("Enter your mark 5"));


// Display collected details in console
console.log("-------------Student Details-------------");
//  print student name and class
console.log("Name Student",name1, "in Class", class1);
console.log("Name Student",name2, "in Class", class2);
console.log("Name Student",name3, "in Class", class3);
console.log("Name Student",name4, "in Class", class4);
console.log("Name Student",name5, "in Class", class5);

console.log("-------------Student Subjects Marks-------------");
//  print all 5 subject marks
console.log("Name Student",name1,  "Marks", mark1);
console.log("Name Student",name2,  "Marks", mark2);
console.log("Name Student",name3,  "Marks", mark3);
console.log("Name Student",name4,  "Marks", mark4);
console.log("Name Student",name5,  "Marks", mark5);
// ==============================================
// TASK 2: Calculate Total and Average
// ==============================================

// 1. Calculate total marks from all subjects
// 2. Calculate average percentage
// 3. Store results in variables
// 4. Display total and average marks in console

console.log("--------Student Total Marks and Average---------");
//  your code here
let total_marks=mark1+mark2+mark3+mark4+mark5;
let average_percentage=total_marks/5;
console.log("Total Marks", total_marks, "Average Percentage", average_percentage);  


// ==============================================
// TASK 3: Determine Grade Category
// ==============================================

// 1. Use conditional statements to determine grade (A, B, C, D, F)
// 2. Based on average percentage:
//    - 90–100 → A
//    - 80–89 → B
//    - 70–79 → C
//    - 60–69 → D
//    - Below 60 → F

console.log("-------------Student Grade-------------");
//  your code here
// ==================mark1============================
if(mark1>=90 && mark1<=100){
    console.log("A");
}
else if(mark1>=80 && mark1<=89){
    console.log("B");
}
else if(mark1>=70 && mark1<=79){
    console.log("C");
}
else if(mark1>=60 && mark1<=69){
    console.log("D");
}
else{
    console.log("F");  
}
// ==================mark2============================
if(mark2>=90 && mark2<=100){
    console.log("A");
}
else if(mark2>=80 && mark2<=89){
    console.log("B");
}
else if(mark2>=70 && mark2<=79){
    console.log("C");
}
else if(mark2>=60 && mark2<=69){
    console.log("D");
}
else{
    console.log("F");   
}
// ===================mark3===========================
if(mark3>=90 && mark3<=100){
    console.log("A");
}
else if(mark3>=80 && mark3<=89){
    console.log("B");
}
else if(mark3>=70 && mark3<=79){
    console.log("C");
}
else if(mark3>=60 && mark3<=69){
    console.log("D");
}
else{
    console.log("F");   
}   
// ===================mark4===========================
if(mark4>=90 && mark4<=100){
    console.log("A");
}
else if(mark4>=80 && mark4<=89){
    console.log("B");
}
else if(mark4>=70 && mark4<=79){
    console.log("C");
}
else if(mark4>=60 && mark4<=69){
    console.log("D");
}
else{
    console.log("F");   
}
// ===================mark5===========================
if(mark5>=90 && mark5<=100){
    console.log("A");
}
else if(mark5>=80 && mark5<=89){
    console.log("B");
}
else if(mark5>=70 && mark5<=79){
    console.log("C");
}
else if(mark5>=60 && mark5<=69){
    console.log("D");
}
else{
    console.log("F");   
}
// ==============================================
// TASK 4: Check Subject Performance
// ==============================================

// 1. For each subject, check if student passed (marks >= 40)

// 2. Count how many subjects passed/failed
// 3. Display subject performance and summary

console.log("-------------Subject Performance-------------");
//  your code here
let Passed=0;
let Failed=0;
// ==============================================
if(mark1>=40){
    Passed = Passed+1 ;
    console.log("Passed mark1", mark1);
}
else{
    Failed=Failed+1;
    console.log("Failed mark1", mark1);
}
// ==============================================
if(mark2>=40){
    Passed = Passed+1 ;
    console.log("Passed mark2", mark2);
}
else{
    Failed=Failed+1;
    console.log("Failed mark2", mark2);
}
// ==============================================
if(mark3>=40){
    Passed = Passed+1 ;
    console.log("Passed mark3", mark3);
}
else{
    Failed=Failed+1;
    console.log("Failed mark3", mark3);
}
// ==============================================
if(mark4>=40){
    Passed = Passed+1 ;
    console.log("Passed mark4", mark4);
}
else{
    Failed=Failed+1;
    console.log("Failed mark4", mark4);
}
// ==============================================
if(mark5>=40){
    Passed = Passed+1 ;
    console.log("Passed mark5", mark5);
}
else{
    Failed=Failed+1;
    console.log("Failed mark5", mark5);
}   
// ==============================================
console.log("-------------Summary-------------");
//  print number of subjects passed and failed
console.log("Passed", Passed, "Failed", Failed);

// ==============================================
// TASK 5: Bonus Features
// ==============================================

// 1. Check if student is eligible for scholarship (average >= 85)
// 2. Determine performance category (Excellent, Good, Average, Poor)

//  your code here

console.log("-------------Bonus Features-------------");
//  Display eligibility, performance category, etc.

switch(mark1>=85){
    case true:
        console.log(name1,"=> Eligible for scholarship");
        break;
    case false:
        console.log(name1,"=> Not Eligible for scholarship");
        switch(mark1>=70 && mark1<=84){
            case true:
                console.log(name1,"=> Good");
                break;
            case false:
                switch(mark1>=60 && mark1<=69){
                    case true:
                        console.log(name1,"=> Average");
                        break;
                    case false:
                        console.log(name1,"=> Poor");
                        break;
                }
                break;  
        }
        break;
}   

// ==============================================
switch(mark2>=85){
    case true:
        console.log(name2,"=> Eligible for scholarship");
        break;
    case false:
        console.log(name2,"=> Not Eligible for scholarship");
        switch(mark2>=70 && mark2<=84){
            case true:
                console.log(name2,"=> Good");
                break;
            case false:
                switch(mark2>=60 && mark2<=69){
                    case true:
                        console.log(name2,"=> Average");
                        break;
                    case false:
                        console.log(2,"=> Poor");
                        break;
                }
                break;  
        }
        break;
}   

// ==============================================
switch(mark3>=85){
    case true:
        console.log(name3,"=> Eligible for scholarship");
        break;
    case false:
        console.log(name3,"=> Not Eligible for scholarship");
        switch(mark3>=70 && mark3<=84){
            case true:
                console.log(name3,"=> Good");
                break;
            case false:
                switch(mark3>=60 && mark3<=69){
                    case true:
                        console.log(name3,"=> Average");
                        break;
                    case false:
                        console.log(name3,"=> Poor");
                        break;
                }
                break;  
        }
        break;
}   

// ==============================================
switch(mark4>=85){
    case true:
        console.log(name4,"=> Eligible for scholarship");
        break;
    case false:
        console.log(name4,"=> Not Eligible for scholarship");
        switch(mark4>=70 && mark4<=84){
            case true:
                console.log(name4,"=> Good");
                break;
            case false:
                switch(mark4>=60 && mark4<=69){
                    case true:
                        console.log(name4,"=> Average");
                        break;
                    case false:
                        console.log(name4,"=> Poor");
                        break;
                }
                break;  
        }
        break;
}   

// ==============================================
switch(mark5>=85){
    case true:
        console.log(name5,"=> Eligible for scholarship");
        break;
    case false:
        console.log(name5,"=> Not Eligible for scholarship");
        switch(mark5>=70 && mark5<=84){
            case true:
                console.log(name5,"=> Good");
                break;
            case false:
                switch(mark5>=60 && mark5<=69){
                    case true:
                        console.log(name5,"=> Average");
                        break;
                    case false:
                        console.log(name5,"=> Poor");
                        break;
                }
                break;  
        }
        break;
}
