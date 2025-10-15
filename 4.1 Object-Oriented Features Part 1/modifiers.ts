/// access modifiers

// public, private, protected

class BankAccount{
    public accountno: number;
    private balance: number;
    protected ownername: string;

    constructor(accountno: number, balance: number, ownername:string){
        this.accountno = accountno;
        this.balance = balance;
        this.ownername = ownername;
    }
    deposit(amount:number)
{
    this.balance = amount;

}
getbalance(){
    return this.balance;
}

}

const user = new BankAccount(1234, 122222, "anamkia");

console.log(user.accountno);

console.log(user.getbalance());