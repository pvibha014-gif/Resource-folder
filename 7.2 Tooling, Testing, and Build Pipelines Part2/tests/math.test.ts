
import {add, multiply, subtract, d} from "../src/math";

test("adds 2 + 3 to equal 5", ()=>{
    expect(add(2,3)).toBe(5);
});

test("subtracts 10 - 4 to equal 6", ()=>{
    expect(subtract(10,4)).toBe(6);
});

test("multiples 4*7 to equal 28", ()=>{
    expect(multiply(4,7)).toBe(28);
});

test("divides 8 / 2 to equal 4",()=>{
    expect(d(8,2)).toBe(4);
})
