const inp = document.querySelector('#inp');
const btn = document.querySelector('#btn');
const list = document.querySelector('#list');


btn.addEventListener('click',()=>{

    const todoText = inp.value;


    if (todoText === "") {
        alert('Empty Todo');
        return;
    }

    const li = document.createElement('li');

    li.innerText = todoText;

    // adding remove todo event

    li.addEventListener('click', () => {
        //li.remove();
        let text1 = li.innerText;
        li.innerText = "";
        let text2 = li.firstChild.innerText;
        li.firstChild.innerText = text1;
        li.innerText = text2;


        swap()
    })


    list.append(li);

    inp.value = "";

})