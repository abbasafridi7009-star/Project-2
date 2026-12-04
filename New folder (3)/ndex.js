let input = document.getElementById("input");
let textarea = document.getElementById("textarea");
let show = document.getElementById("show");

const submentData = () => {

    if (input.value.trim() === "" || textarea.value.trim() === "") {
        return alert("Fill it");
    }

    let Tital = document.createElement("li");
    Tital.innerText = input.value;

    let desc = document.createElement("h4");
    desc.innerText = textarea.value;

    let btn = document.createElement("button");
    btn.innerText = "Delete";

    btn.addEventListener("click", () => {
        Tital.remove();
        desc.remove();
        btn.remove();
    });

    show.append(Tital);
    show.append(desc);
    show.append(btn);

    input.value = "";
    textarea.value = "";
};

