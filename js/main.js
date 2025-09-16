document.querySelector("#form-valid").addEventListener("submit", function (e) {
    e.preventDefault();
    var works = document.querySelector("#works").value;
    var result = document.querySelector("#result");

    if (works == "") {
        alert("enter value");
        e.preventDefault();

    } else {
        var myli = document.createElement("li");
        myli.setAttribute("class", "d-flex justify-content-between align-items-center mb-2");
        myli.innerHTML = works;

        var mydel = document.createElement("button");
        mydel.setAttribute("class", "btn btn-danger ")
        mydel.innerHTML = "Delete";
        myli.append(mydel);

        mydel.addEventListener("click", function () {
            myli.remove();
        });

        result.append(myli);
        document.querySelector("#works").value = '';
    }
});

