
// Function to calculate the discount based on the user's budget
function discount() {
    
    let userBudget = document.getElementById("budget").value;

    
    const dicountRate = 0.20; // 20% discount

    
    let discount = userBudget * dicountRate;
    document.getElementById("display-discount").innerHTML = `
            <div class="row mt-4">
            <div class="col-md-6">
                <div class="side-box text-center border border-dark p-3">
                    <h5>Recommended Brands:</h5>
                    <button class="btn btn-secondary m-1">Mac</button>
                    <button class="btn btn-secondary m-1">ACER</button>
                    <button class="btn btn-secondary m-1">LENOVO</button>
                    <p>Eligible Discount:<span class="bg-success">${discount}</span></p>
                </div>
            </div>`
}
    function getLocations() {
        document.getElementById("hippo").innerHTML = `
            <div class="col-md-6">
                <div class="side-box text-center border border-dark p-3">
                    <h5>Locations:
                        <ul class="list-unstyled">
                            <button class="btn btn-warning mt-3" onclick="loc()">SM MEGAMALL</button>
                            <button class="btn btn-warning mt-3" onclick="loc()">SM MALL OF ASIA</button>
                            <button class="btn btn-warning mt-3" onclick="loc()">OPUS MALL</button>
                        </ul>
                    </h5>
                </div>
            </div>
            </div>`
}
            

letdisvalue = number(document.getElementById("budget").value);
//display the output
document.getElementById("display-discount").innerText = discount.toFixed(`2`);
