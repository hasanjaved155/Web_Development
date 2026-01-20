// const keyPad = document.getElementById('keypad');
// const inp = document.getElementById('inp');

// keyPad.addEventListener('click', function (e) {
//     if (e.target.nodeName !== 'BUTTON') {
//         return;
//     }

//     const buttonText = e.target.innerText;

//     if (buttonText === "C") {
//         inp.value = "";
//     }
//     else if (buttonText === '=') {
//         try {
//             inp.value = eval(inp.value); 
//         } catch (e) {
//             inp.value = "Invalid Expression";
//         }
//     }
//     else {
//         inp.value += buttonText;   
//     }
// })

//--------------------or-----------------------

const buttons = document.querySelectorAll('button');
const input = document.querySelector('input');

for (let button of buttons) {
    
    button.addEventListener('click', (e) => {
       
        const buttonText = e.target.innerText;
        if (buttonText === 'C') {
            input.value = "";
        }
        else if (buttonText === '=') {

            try {
                input.value = eval(input.value);
            }
            catch (e) {
                input.value = 'Invalid Operation'
            }
           
        }
        else {
            input.value += buttonText;
        }
    
    });
}
