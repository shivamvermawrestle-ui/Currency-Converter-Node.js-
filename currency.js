import readline from "readline"
import axios from "axios"


const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})

const API_URL = "https://open.er-api.com/v6/latest";

const currencyConverter=async (from,to,amount) => {
    try {
        const res=await axios.get(`${API_URL}/${from} `)
        const rates=res.data.rates
        if(!rates[to.toUpperCase()]){
            console.log(`Invalid target currency code${to}`);
        }
                const converted=amount *rates[to.toUpperCase()]
            console.log(`${amount} ${from.toUpperCase()} =${converted.toFixed(2)} ${to.toUpperCase()}`);
    } catch (error) {
        console.error("Error fetching exchange rates:",error)
    }
    
}

rl.question("Enter Target Currency(eg:USD):",(from)=>{
    rl.question("Enter Base Currency(eg:INR)",(to)=>{
        rl.question("Amount to be converted:",(amount)=>{
            currencyConverter(from,to,parseFloat(amount))
        })
    })
})
