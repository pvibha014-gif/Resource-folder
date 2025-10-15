// numberic, string, mixed- heterogeneous 

enum Status {
    Active = 4 ,  // 0
     Iactive, // 1
     Pending //2
}

let userStatus: Status = Status.Pending
console.log(userStatus);

// reverse mapping in enums 
console.log(Status[5]);
enum Role {
    User = "vibha",
    Admin = "students"
}
console.log(Role.Admin);


const enum Mixed{
    yes= "yes",
    no = 1,
 }
 console.log(Mixed.yes);