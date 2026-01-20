function fun(){
    let b = 100;

    const c = function(){
        b++;
        console.log(b);
    }
    return c;
}

const f = fun();
f();
f();
f();