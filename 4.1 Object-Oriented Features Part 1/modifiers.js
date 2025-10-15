/// access modifiers
// public, private, protected
var BankAccount = /** @class */ (function () {
    function BankAccount(accountno, balance, ownername) {
        this.accountno = accountno;
        this.balance = balance;
        this.ownername = ownername;
    }
    BankAccount.prototype.deposit = function (amount) {
        this.balance = amount;
    };
    BankAccount.prototype.getbalance = function () {
        return this.balance;
    };
    return BankAccount;
}());
var user = new BankAccount(1234, 122222, "anamkia");
console.log(user.accountno);
console.log(user.getbalance());
