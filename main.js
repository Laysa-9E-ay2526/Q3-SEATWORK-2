
// Function to calculate the discount based on the user's budget
function discount() {
    
    let userBudget = document.getElementById("budget").value;

    
    const dicountRate = 0.20; // 20% discount

    
    const discount = userBudget * dicountRate;
    document.getElementById("display-discount").innerText = discount.toFixed(2);

}