const students = [
{
    id: 1,
    name: "Rahul Patil",
    email: "rahul@gmail.com",
    course: "MERN Stack",
    marks: 85,
    city: "Pune",
    isActive: true,
},
{
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    course: "Java",
    marks: 92,
    city: "Mumbai",
    isActive: true,
},
{
    id: 3,
    name: "Amit Deshmukh",
    email: "amit@gmail.com",
    course: "Python",
    marks: 68,
    city: "Pune",
    isActive: false,
},
{
    id: 4,
    name: "Sneha Joshi",
    email: "sneha@gmail.com",
    course: "MERN Stack",
    marks: 75,
    city: "Nashik",
    isActive: true,
},
{
    id: 5,
    name: "Rohan Shinde",
    email: "rohan@gmail.com",
    course: "Java",
    marks: 55,
    city: "Mumbai",
    isActive: true,
},
{
    id: 6,
    name: "Neha Pawar",
    email: "neha@gmail.com",
    course: "Python",
    marks: 88,
    city: "Pune",
    isActive: true,
}
];
//Q1
/*for(let e of students)
{
    console.log(e)
}*/
//Q2
/*for(let i=0;i<students.length;i++)
{
    console.log("name= "+ students[i].name)
    console.log("email= " + students[i].email)
    console.log("course= "+ students[i].course)
}*/
//Q3
//students.filter((students)=>students.course=="MERN Stack").forEach((students)=>console.log(students))
//Q4
//students.filter((students)=>students.marks>75).forEach((students)=>console.log(students))
//Q5

const res=students.find((e)=>e.id==3);
console.log(res)