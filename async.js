const resendBtn  = document.getElementById('resendBtn');
const timerText  = document.getElementById('timerText');

let countdown = 10;

const timer = setInterval(function() {

    timerText.textContent = 'Button available in ' + countdown + ' seconds';

    if (countdown === 0) {
        clearInterval(timer);                        
        resendBtn.disabled = false;                  
        timerText.textContent = 'You can now resend the verification email.';
        console.log('Resend button is now active.');
    }

}, 1000);

const studentDatabase = [
    { id: 1, firstName: 'Nelisiwe', lastName: 'Ndarane',  email: 'nelisiwe@email.com', course: 'Computer Science',  age: 21 },
    { id: 2, firstName: 'Rerah', lastName: 'Zulu',  email: 'rerah@email.com',  course: 'Financial Accounting', age: 20 },
    { id: 3, firstName: 'Zoe', lastName: 'Zwide',  email: 'zoe@email.com', course: 'Trafficing',  age: 19 },
    { id: 4, firstName: 'Sam',  lastName: 'Xhanga',   email: 'sam@email.com', course: 'Nursing', age: 23 },
    { id: 5, firstName: 'Temoso',  lastName: 'Zikode',  email: 'temoso@email.com', course: 'Cyber SEcurity', age: 24},
];

function synchronousDemo() {
    console.log('Step-1 - The function is starting');
    console.log('Step-2 - The Process is in action');
    console.log('Step-3 - The function reached the final stage');
}
synchronousDemo();

function fetchStudents() {
    console.log('Fetching student records... please wait 3 seconds.');

    setTimeout(function() {
        console.log(' Student Records from studentDatabase ');

studentDatabase.forEach(function(student) {
    console.log(
    'ID: '          + student.id         +
    ' Name: '     + student.firstName   +
    ' Surname '   + student.lastName    +
    ' Email: '    + student.email       +
    ' Course: '   + student.course      +
    ' Age: '      + student.age
     );
        });

        console.log('End of Records.');
    }, 3000); 
}
fetchStudents();