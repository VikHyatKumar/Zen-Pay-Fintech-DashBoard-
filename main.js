const ctx = document.getElementById("myChart");
const getGradient = (ctx, chartArea)=>{
    let gradient =ctx.createLinearGradient(0, 
        chartArea.bottom,
        0, 
        chartArea.top
    );
    gradient.addColorStop(0.9, "rgba(21,123,243,0.2");
    gradient.addColorStop(0,"transparent");
    return gradient;
    
}
new Chart(ctx, {
  type: "line",
  data: {
    labels: ["Jan", "Feb", "April", "May", "Jun", "Jul", "Aug", "Sep"],
    datasets: [
      {
        data: [3, 2, 5, 4, 19, 20, 17, 15, 21],
        borderWidth: 2,
        borderColor: "#157bf8",
        lineTension: 0.8,
        fill: true,
        backgroundColor: (context) => {
          const chart = context.chart;
          const { ctx, chartArea } = chart;
          if(!chartArea) return;
return getGradient(ctx, chartArea)
        },
      },
    ],
  },
  options: {
    responsive:false,
    scales:{
        y:{beginAtZero:true}
    },
    plugins:{
        legend:{display:false}
    }
  },
});




const transactions = [
  {
    status:1,
    name:"Vikhyat Kumar",
    image:"assets/flutterwave.jpg",
    email:"vikhyattest@gmail.com",
    date:new Date().toLocaleDateString(),
    amount: "$210",
  },
  {
    status:1,
    name:"Vikhyat Kumar",
    image:"assets/flutterwave.jpg",
    email:"vikhyattest@gmail.com",
    date:new Date().toLocaleDateString(),
    amount: "$210",
  },
  {
    status:2,
    name:"James",
    image:"assets/paystack.jpg",
    email:"james@gmail.com",
    date:new Date().toLocaleDateString(),
    amount: "50",
  },
  {
    status:1,
    name:"Martin",
    image:"assets/paypal.jpg",
    email:"martin@gmail.com",
    date:new Date().toLocaleDateString(),
    amount: "$100",
  },
  {
    status:0,
    name:"Daniel",
    image:"assets/profile.jpg",
    email:"daniel@gmail.com",
    date:new Date().toLocaleDateString(),
    amount: "$5",
  },
]



const shortenTextFormatter = (text,maxLength) => text.length >maxLength? "..." 
+text.slice(maxLength) : text;
/* Output transactions */
let status = data.status === 1 ? "Success" : data.status === 0 ? "Failed" : "Processing";
transactions.forEach((data) => {
  document
    .querySelector(".transactions table tbody")
    .insertAdjacentHTML(
      "beforeend",
      `
      <tr>
        <td class="minimize">
          <div class="profile">
            <img src="${data.image}" />
          </div>
        </td>
        <td title="${data.name}" class="minimize">
          ${data.name}</td>
        <td class= "minimize">$(data.date)</td>
        <td title = "${data.email}">${shortenTextFormatter(data.email,11)}</td>

        <td title= "${data.amount}">${data.amount}</td>

        <td>
        <div class= "${status}">${status}</div>
        </td>
      </tr>
      `
    );
});


const themeSwitch = document.getElementById("theme-switch");
const html = document.firstElementChild;
themeSwitch.onclick= () =>{
  html.classList.toggle("dark")
};
