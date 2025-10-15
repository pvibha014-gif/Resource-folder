function bookTrip(customer, callback){
    setTimeout(()=>{
        console.log(`Booking trip ${customer}...`);
        callback();
    }, 1000);
}
//callback hell
function planItinerary(){
    setTimeout(()=>{
        console.log(`planning itinerary...`);
        setTimeout(()=>{
            console.log(`booking a flight`);
            setTimeout(()=>{
                console.log(`booking a hotel`);
                setTimeout(()=>{
                    console.log(`arrange local passport`);
                    setTimeout(()=>{
                        console.log(`sending confirmation email`);
                        setTimeout(()=>{
                            console.log(`trip ready for customer`);
                        }, 2000);
                    }, 3000);
                },1000);
            }, 1500);
        }, 2000);
    }, 5000);
}


bookTrip("vibha", planItinerary);