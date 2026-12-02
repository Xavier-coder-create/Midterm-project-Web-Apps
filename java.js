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