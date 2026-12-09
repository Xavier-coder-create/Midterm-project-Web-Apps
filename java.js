//javascript func for the calculator.html page
function calculate(val)
{
    //declaring result as 0 to make it not a local variable and to reset it to 0 each time the function is called
    let result = 0;
    //getting values from input fields and storing them in variables
    let S = (document.getElementById('S').value);
    let U = (document.getElementById('U').value);
    let V = (document.getElementById('V').value);
    let A = (document.getElementById('A').value);
    let T = (document.getElementById('T').value);
    //makes sure time is valid
    if (Number(T) <0)
    {
        document.getElementById('result').innerHTML = "Time cannot be negative";
        return;
    }
    //Calculate S
    //if else statements to check which variable the user wants to find
    if (val === 'S')
    {
        //checking which varaibles are not empty and using the appropriate formula to calculate S
        if (U !=="" && A !=="" && T !=="")
        {
            result = U*T +0.5*A*T*T;
        }
        else if (U!==""&& V!==""&& T!=="")
        {
            //using parseFloat to convert the string values to numbers before calculating the average of U and V and multiplying by T becuase they arent auto converted to numbers when using the + operator
            result = ((parseFloat(U)+parseFloat(V))/2) * T;
        }
        else if (V!==""&& A!==""&& T!=="")
        {
            result = V*T - 0.5*A*T*T;
        }
        //checking if u v and a arent empty or a isint 0 to avoid a nan
        else if (U!==""&& V!=="" && A!=="" && Number(A)!==0)
        {
            result = V*V - U*U; 
            result = result/(2*A);
        }
        //checking if s isint empty to return s if already entered
        else if(S!=="")
        {
            result = S;
        }
        //incase required variables havent been enterd
        else
        {
            result = "Please enter the required values to calculate S";
        }
        //setting the p element with id result to the result variable
        document.getElementById('result').innerHTML = result;
    }
    //calculate U
    if (val === 'U')
    {
        //checking whch variables are not empty and using the appropriate formula to calculate U
        if (V !=="" && A !=="" && T !=="")
        {
            result = V - A*T;
        }
        //making sure t doesnt = 0 aswell as not empty to avoid a nan
        else if (S!==""&& A!==""&& (T !== "" && Number(T) !== 0))
        {
            result = (S - 0.5*A*T*T)/T;
        }
        else if (S!==""&& V!==""&& (T !== "" && Number(T) !== 0))
        {
            result = (2*S/T) - V;
        }
        else if (S!==""&& V!=="" && A!=="")
        {
            result = V*V - 2*A*S;
            result = Math.sqrt(result);
            //checks if it was a negative number that was square rooted
            if (isNaN(result))
            {
                result = "invalid input NAN error";
            }
            //gives both positive and negative values for u as it could be either the +- sign means it will display something like +-5
            else if (result !== 0){
                result = "±" + result;
            }
        }
        //is u isint blank it equals u 
        else if(U!=="")
        {
            result = U;
        }
        //incase required variables havent been enterd
        else
        {
            result = "Please enter the required values to calculate U";
        }
        //setting p element with id result to the result variable
        document.getElementById('result').innerHTML = result;
    }
    //calculate V
    if (val === 'V')
    {
        //checking whch variables are not empty and using the appropriate formula to calculate V
        if (U !=="" && A !=="" && T !=="")
        {
            result = Number(U) + A*T;
        }
        else if (S!==""&& U!==""&& (T !== "" && Number(T) !== 0))
        {
            result = (2*S/T) - U;
        }
        else if (S!==""&& A!==""&& (T !== "" && Number(T) !== 0))
        {
            result = (Number(S)+0.5*A*T*T)/T;
        }
        else if (S!==""&& U!=="" && A!=="")
        {
            result = U*U + 2*A*S;
            result = Math.sqrt(result);
            //checks if it was a negative number that was square rooted
            if (isNaN(result))
            {
                result = "invalid input NAN error";
            }
            //gives both positive and negative values for v as it could be either the +- sign means it will display something like +-5
            //makes sure result isint 0 as it cant be +- 0
            else if (result !== 0){
                result = "±" + result;
            }
        }
        //is v isint blank it equals v
        else if(V!=="")
        {
            result = V;
        }
        //incase required variables havent been enterd
        else
        {
            result = "Please enter the required values to calculate V";
        }
        //setting p element with id result to the result variable
        document.getElementById('result').innerHTML = result;
    }
    //calculate A
    if (val === 'A')
    {
        //checking whch variables are not empty and using the appropriate formula to calculate A
        //making sure if something is divided by a variable that variable isint 0 to avoid a nan
        if (U !=="" && V !=="" && (T !==""&& Number(T) !== 0))
        {
            result = (V-U)/T;
        }
        else if (S!==""&& U!==""&& (T !== "" && Number(T) !== 0))
        {
            result = (2*(S-U*T))/(T*T);
        }
        else if (S!==""&& V!==""&& (T !== "" && Number(T) !== 0))
        {
            result = (2*(V*T-S))/(T*T);
        }
        else if ((S !== "" && Number(S) !== 0)&& U!=="" && V!=="")
        {
            result = (V*V - U*U)/(2*S);
        }
        //is a isint blank it equals a
        else if(A!=="")
        {
            result = A;
        }
        //incase required variables havent been enterd
        else
        {
            result = "Please enter the required values to calculate A";
        }
        //setting p element with id result to the result variable
        document.getElementById('result').innerHTML = result;
    }
    //calculate T
    if (val === 'T')
    {
        //checking whch variables are not empty and using the appropriate formula to calculate T
        if (U !=="" && V !=="" && (A !== "" && Number(A) !== 0))
        {
            result = (V-U)/A;
        }
        else if (S!==""&& U!==""&& V!=="" && (Number(U)+Number(V))!==0)
        {
            result = (2*S)/(Number(U)+Number(V));
        }
        else if (S!==""&& U!==""&& (A!==""&& Number(A) !== 0))
        {
            result = (-U + Math.sqrt(U*U + 2*A*S))/A;
            //checks if it was a negative number that was square rooted
            if (isNaN(result))
            {
                result = "invalid input NAN error";
            }
            //checks if the result is negative and if it is it uses the other formula to get a positive value
            //since im using the quadratic formula to get time if the result is negative i needa use the  - version instead of the +verson
            if(result<0)
            {
                result = (-U - Math.sqrt(U*U + 2*A*S))/A;
            }
        }
        else if (S!==""&& V!=="" && (A!==""&& Number(A) !== 0))
        {
            result = (Number(V) - Math.sqrt(V*V - 2*A*S))/A;
            //checks if it was a negative number that was square rooted
            if (isNaN(result))
            {
                result = "invalid input NAN error";
            }
            //checks if the result is negative and if it is it uses the other formula to get a positive value
            //since im using the quadratic formula to get time if the result is negative i needa use the  + version instead of the - verson
            if(result<0)
            {
                result = (Number(V) + Math.sqrt(V*V - 2*A*S))/A;
            }
        }
        //is t isint blank it equals t
        else if(T!=="")
        {
            result = T;
        }
        //incase required variables havent been enterd
        else
        {
            result = "Please enter the required values to calculate T";
        }
        //checks if times negative
        if (Number(result) < 0)
        {
            result = "Time cannot be negative";
        }
        //setting p element with id result to the result variable
        document.getElementById('result').innerHTML = result;
    }
}
//easy problems
//easy counter declared outside so its not a. local variable
//counters are used to make it so the problems are looped through and no just the same couple 
let easyCounter = 0;
let hardCounter = 0;
//javascript func for the problems.html page specifically the easy problems button
function easyProblems()
{
    //make it so answerrs stay hidden
    document.getElementById("solution").hidden = true;
    //array of easy peoblems to loop through
    //declaring a array with values already inside its a string array with each one in quotes and commas to seperate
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
    let easyAnswers = [
    "1. V = 15 m/s",
    "2. S = 60 m",
    "3. A = 5 m/s²",
    "4. S = 300 m",
    "5. U = 10 m/s",
    "6. S = 36 m",
    "7. T = 5 s",
    "8. Speed = 29.43 m/s",
    "9. S = 75 m",
    "10. A = -5 m/s²"];
    //sets p element with id problem to current easy problem
    document.getElementById("problem").innerHTML = easyProblems[easyCounter];
    document.getElementById("solution").innerHTML = easyAnswers[easyCounter];
    easyCounter++;
    //once the counter reachers >9 it resets to 0 so an error isnt thrown and the problems loop through
    if (easyCounter >= easyProblems.length)
    {
        easyCounter = 0;
    }
}
//javascript func for the problems.html page specifically the hard problems button
function hardProblems()
{
    document.getElementById("solution").hidden = true;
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
    let hardAnswers = [
    "1. A = -3.91 m/s², T = 6.4 s",
    "2. S = 20.39 m, T = 2.04 s",
    "3. A = 4 m/s², T = 5 s",
    "4. T = 4.04 s, V = 39.62 m/s downwards",
    "5. S = 300 m, T = 20 s",
    "6. U = 5 m/s, V = 25 m/s",
    "7. S = 31.86 m, T = 5.10 s",
    "8. A = 4 m/s², T = 10 s",
    "9. S = 412.5 m",
    "10. V = 20.49 m/s, T = 2.38 s"
];
    
    //sets p element with id problem to current hard problem
    document.getElementById("problem").innerHTML = hard[hardCounter];
    //sets p element with id answer to current hard answer
    document.getElementById("solution").innerHTML = hardAnswers[hardCounter];
    //increments the counter so the next problem is displayed when the button is clicked again
    hardCounter++;
    //once the counter reachers >9 it resets to 0 so an error isnt thrown and the problems loop through
    if (hardCounter >= hard.length)
    {
        hardCounter = 0;
    }
}
//javscript func to show the answer
function showAnswer()
{
    //gets the p element with id solution and sets its hidden to false
    document.getElementById("solution").hidden = false;
}