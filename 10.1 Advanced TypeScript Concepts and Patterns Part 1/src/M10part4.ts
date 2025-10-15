// advance types
// condtional types allow logic based decision 

type IsString<T> = T extends string?'yes' :'no';
type Test1 = IsString<string>; //'yes'
type Test2 = IsString<number> // 'no'

// use case is that we filter types 

//infer keyword - allow to extract types within conditional types

type ReturnType<T> = T extends (...args:any[])=> infer R?R :never;

type Myf = () =>number;
type Result = ReturnType<Myf>; // it infers from line 14

// template  literal types - useful for generating new string type based on existing ones

type EventType = "click" | "hover";
type eVENTHandlerNames = `one${Capitalize<EventType>}`; // "oneClick" | "oneHover"


//{pick} == creates a type by picking specific properties

type User = {id: number; name: string; age:number};
type UserPreview = Pick<User, 'id' |'name'>;


//omit - omitting/excluding specifc properties

type UserWithoutAgee = Omit<User, 'age'>;


// record - map type of keys to a type of values

type Status = "loading" | "success"|"error";
type StatusMsg = Record<Status, string>


//extract and exclude-

type A = "a"| "b" |"c";
type B = "a"| "b";
type onlyA = Exclude<A,B>; // "c";
type InBoth = Extract<A,B>; // "a"|"b"

//Task 1: assignment- partial, required, readonly

//Task 2: utility types: --google it out