// numberic, string, mixed- heterogeneous 
var Status;
(function (Status) {
    Status[Status["Active"] = 4] = "Active";
    Status[Status["Iactive"] = 5] = "Iactive";
    Status[Status["Pending"] = 6] = "Pending"; //2
})(Status || (Status = {}));
var Role;
(function (Role) {
    Role["User"] = "vibha";
    Role["Admin"] = "students";
})(Role || (Role = {}));
console.log(Role.Admin);
var userStatus = Status.Pending;
console.log(userStatus);
console.log("yes" /* Mixed.yes */);
