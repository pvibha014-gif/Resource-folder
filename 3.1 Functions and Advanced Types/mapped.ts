type MakeNull<T> = {
    [k in keyof T]: null; //every property becomes null.
}
/**
 * type Nullable = {
 *  name: null;
 * age: null;
 * }
 */
type User = { name: string};
type Nullable = MakeNull<User>;
const user: Nullable = {name:null};
console.log(user);
