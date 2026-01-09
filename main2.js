let parkings = [
    {
        number: 1,
        occupied: true,
    },
    {
        number: 2,
        occupied: false,
    },
    {
        number: 3,
        occupied: false,
    },
    {
        number: 4,
        occupied: false,
    },
];
let tbody = document.getElementById("bodytable");
function setData() {
    tbody.innerHTML = "";

    for (let i = 0; i < parkings.length; i++) {
        tbody.innerHTML += `
   
        <tr
        class="block w-full px-2 py-4 not-last:border-b not-last:border-[#888080]"
        >
                <td class="w-[100px] text-center">${parkings[i].number}</td>
                <td class="w-[100px] text-center text-[${parkings[i].occupied==true? "red" : "green"}]">${parkings[i].occupied==true? "not available" : "availble"}</td>
                <td class="w-[100px] text-center">-</td>
                <td class="w-[100px] text-center">50 MAD</td>
        </tr>
   `;
    }
}

setData();
let back = document.getElementById("back");
back.addEventListener("click", () => {
    window.location = "index.html";
});
