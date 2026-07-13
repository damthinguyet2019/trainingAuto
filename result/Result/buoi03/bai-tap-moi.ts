//Bai 1: If else kiem tra trang thai don hang
const orderStatus:string = "shipped";
let orderMessage:string;

if(orderStatus === "pending") {
    orderMessage = "Don hang dang cho xu ly";
    } else if(orderStatus === "shipped") {
    console.log("Don hang da giao cho van chuyen");
    }else if(orderStatus === "delivered") {
    console.log("Don hang da duoc giao thanh cong");
    } else if (orderStatus === "cancelled") {
    console.log("Don hang da bi huy");
    }
    else {
    console.log("Trang thai khong xac dinh");
    }

//Bai 2: 
// Vong lap tinh tong doanh thu
const dailyRevenue:number[] = [150000, 230000, 0, 180000, 350000, 420000, 0 ]; // Doanh thu hang ngay trong tuan
const totalRevenue:number = dailyRevenue.reduce((sum:number, current:number) => sum + current, 0);
console.log("Tong doanh thu ca tuan: " + totalRevenue + " d"); // Tong doanh thu ca tuan: 1330000 d
console.log("doanh thu tung ngay la: " + dailyRevenue); // doanh thu tung ngay la: 150000,230000,0,180000,350000,420000,0


const dailyRevenue2:number[] = [150000, 230000, 0, 180000, 350000, 420000, 0 ]; 
for (let i = 0; i < dailyRevenue2.length; i++) {
   //tim so ngay co doanh thu =0
    if (dailyRevenue2[i] === 0) { // Kiem tra doanh thu cua ngay i co bang 0 hay khong

        console.log("Ngay " + (i + 1) + " khong co doanh thu"); // Neu doanh thu cua ngay i bang 0 thi in ra thong bao
    } else {
        console.log("Ngay " + (i + 1) + " co doanh thu: " + dailyRevenue2[i] + " d"); // Neu doanh thu cua ngay i khac 0 thi in ra doanh thu cua ngay do
    }
    console.log ("tong so ngay co doanh thu = 0 la: " + dailyRevenue2.filter(revenue => revenue === 0).length); // In ra tong so ngay co doanh thu = 0
}