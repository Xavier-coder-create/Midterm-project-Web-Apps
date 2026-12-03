function calculate(val)
{
    let result = 0;
    let S = (document.getElementById('S').value);
    let U = (document.getElementById('U').value);
    let V = (document.getElementById('V').value);
    let A = (document.getElementById('A').value);
    let T = (document.getElementById('T').value);
    //Calvculate S
    if (val === 'S')
    {
        if (U !=="" && A !=="" && T !=="")
        {
            result = U*T +0.5*A*T*T;
        }
        else if (U!==""&& V!==""&& T!=="")
        {
            result = ((parseFloat(U)+parseFloat(V))/2) * T;
        }
        else if (V!==""&& A!==""&& T!=="")
        {
            result = V*T - 0.5*A*T*T;
        }
        else if (U!==""&& V!=="" && A!=="")
        {
            result = V*V - U*U; 
            result = result/(2*A);
        }
        else if(S!=="")
        {
            result = S;
        }
        else
        {
            result = "Please enter the required values to calculate S";
        }
        document.getElementById('result').innerHTML = result;
    }
    //calculate U
    if (val === 'U')
    {
        if (V !=="" && A !=="" && T !=="")
        {
            result = V - A*T;
        }
        else if (S!==""&& A!==""&& T!=="")
        {
            result = (S - 0.5*A*T*T)/T;
        }
        else if (S!==""&& V!==""&& T!=="")
        {
            result = (2*S/T) - V;
        }
        else if (S!==""&& V!=="" && A!=="")
        {
            result = V*V - 2*A*S;
            result = Math.sqrt(result);
        }
        else if(U!=="")
        {
            result = U;
        }
        else
        {
            result = "Please enter the required values to calculate U";
        }
        document.getElementById('result').innerHTML = result;
    }
    //calculate U
    if (val === 'U')
    {
        if (V !=="" && A !=="" && T !=="")
        {
            result = V - A*T;
        }
        else if (S!==""&& A!==""&& T!=="")
        {
            result = (S - 0.5*A*T*T)/T;
        }
        else if (S!==""&& V!==""&& T!=="")
        {
            result = (2*S/T) - V;
        }
        else if (S!==""&& V!=="" && A!=="")
        {
            result = V*V - 2*A*S;
            result = Math.sqrt(result);
        }
        else if(U!=="")
        {
            result = U;
        }
        else
        {
            result = "Please enter the required values to calculate U";
        }
        document.getElementById('result').innerHTML = result;
    }
    //calculate V
    if (val === 'V')
    {
        if (U !=="" && A !=="" && T !=="")
        {
            result = V + A*T;
        }
        else if (S!==""&& U!==""&& T!=="")
        {
            result = (2*S/T) - U;
        }
        else if (S!==""&& A!==""&& T!=="")
        {
            result = (S+0.5*A*T*T)/T;
        }
        else if (S!==""&& U!=="" && A!=="")
        {
            result = U*U + 2*A*S;
            result = Math.sqrt(result);
        }
        else if(V!=="")
        {
            result = V;
        }
        else
        {
            result = "Please enter the required values to calculate V";
        }
        document.getElementById('result').innerHTML = result;
    }
    //calculate A
    if (val === 'A')
    {
        if (U !=="" && V !=="" && (T !==""||T==="0"))
        {
            result = (V-U)/T;
        }
        else if (S!==""&& U!==""&& (T !==""||T==="0"))
        {
            result = (2*(S-U*T))/(T*T);
        }
        else if (S!==""&& V!==""&& (T !==""||T==="0"))
        {
            result = (2*(V*T-S))/(T*T);
        }
        else if ((S!==""||S==="0")&& U!=="" && V!=="")
        {
            result = (V*V - U*U)/(2*S);
        }
        else if(A!=="")
        {
            result = A;
        }
        else
        {
            result = "Please enter the required values to calculate A";
        }
        document.getElementById('result').innerHTML = result;
    }
    //calculate T
    if (val === 'T')
    {
        if (U !=="" && V !=="" && (A !==""||A==="0"))
        {
            result = (V-U)/A;
        }
        else if (S!==""&& U!==""&& V!=="" && (U+V)!==0)
        {
            result = (2*S)/(U+V);
        }
        else if (S!==""&& U!==""&& (A!==""||A==="0"))
        {
            result = (-U + Math.sqrt(U*U + 2*A*S))/A;
        }
        else if (S!==""&& V!=="" && (A!==""||A==="0"))
        {
            result = (-V + Math.sqrt(V*V - 2*A*S))/A;
        }
        else if(T!=="")
        {
            result = T;
        }
        else
        {
            result = "Please enter the required values to calculate T";
        }
        document.getElementById('result').innerHTML = result;
    }
}
//easy problems
//easy counter declared outside so its not a. local variable
let easyCounter = 0;
let hardCounter = 0;
function easyProblems()
{
    //array of easy peoblems to loop through
    let easyProblems = [
        "1. A car starts from rest and accelerates at 3 m/s² for 5 seconds. Find its final velocity.",
    "2. A cyclist travels at a constant velocity of 6 m/s for 10 seconds. Find its displacement.",
    "3. A car accelerates from 5 m/s to 15 m/s in 2 seconds. Find its acceleration.",
    "4. A train travels at a constant velocity of 20 m/s for 15 seconds. Find its displacement.",
    "5. A car accelerates at 2 m/s² for 4 seconds and reaches 18 m/s. Find its initial velocity.",
    "6. A runner starts from rest and accelerates at 2 m/s² for 6 seconds. Find its displacement.",
    "7. A car accelerates from 10 m/s to 30 m/s at 4 m/s². Find the time taken.",
    "8. A ball is dropped from rest for 3 seconds. Find its final speed using g = 9.81 m/s².",
    "9. A car accelerates uniformly from 10 m/s to 20 m/s over 5 seconds. Find its displacement.",
    "10. A car travelling at 20 m/s stops in 4 seconds. Find its acceleration."
    ]
    //sets p element with id problem to current easy problem
    document.getElementById("problem").innerHTML = easyProblems[easyCounter];
    easyCounter++;
    if (easyCounter >= easyProblems.length)
    {
        easyCounter = 0;
    }
}
function hardProblems()
{
    //array of hard peoblems to loop through
    let hard = [
        "1. A car travelling at 25 m/s decelerates uniformly and stops after travelling 80 metres. Calculate its acceleration and stopping time.",

    "2. A ball is thrown vertically upwards at 20 m/s. Calculate its maximum height and the time taken to reach it. Use g = 9.81 m/s².",

    "3. A car accelerates uniformly from 10 m/s to 30 m/s over a distance of 100 metres. Calculate its acceleration and the time taken.",

    "4. A ball is dropped from an 80 metre tall building. Calculate the time taken to reach the ground and its final velocity. Use g = 9.81 m/s².",

    "5. A train travelling at 30 m/s decelerates uniformly at 1.5 m/s². Calculate its stopping distance and stopping time.",

    "6. A car travels 150 metres in 10 seconds with a constant acceleration of 2 m/s². Calculate its initial and final velocities.",

    "7. A ball is thrown vertically upwards from ground level at 25 m/s. Calculate its maximum height and total time in the air before returning to the ground. Use g = 9.81 m/s².",

    "8. A motorcycle starts from rest and reaches 40 m/s after travelling 200 metres with constant acceleration. Calculate its acceleration and the time taken.",

    "9. A car travelling at 15 m/s accelerates at 3 m/s² for 5 seconds, then travels at constant velocity for another 10 seconds. Calculate its total displacement.",

    "10. A car travelling at 30 m/s decelerates at 4 m/s². Calculate its velocity after travelling 60 metres and the time taken to travel that distance."
];
    //sets p element with id problem to current hard problem
    document.getElementById("problem").innerHTML = hard[hardCounter];
    hardCounter++;
    if (hardCounter >= hard.length)
    {
        hardCounter = 0;
    }
}