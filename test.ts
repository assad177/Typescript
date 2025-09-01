// TypeScript CheatSheat


// Number, String, Boolean
let age: number = 22;
let username: string = "Ali";
let isAdmin: boolean = true;

// Array
let scores: number[] = [85, 90, 95];
let fruits: Array<string> = ["Apple", "Mango"];

// Any & Unknown
let anything: any = "Hello";
let notSure: unknown = 42;

// types and interfaces both are used to define the shape of object
//usage use interface when you extend it later use types for simple object
// problem we have to explicity define type with each object
const user: { name: string, age: number, salary: number } = { name: "a", age: 45, salary: 0 }

// instead of this we used interfaces

interface user {
    name: string,
    age: number
}
//we also extend properties of a user
interface user1 extends user {
    salary: number
}
const u1: user1 = { name: "A", age: 90, salary: 4500 }






//type------------------------------------

type Person = {
    name: string,
    age: number,

}
const student: Person = { name: "Assad", age: 34 }


type Employee = {
    name: string,
    age: number
}
type Manger = Employee & { salary: number }
const manager: Manger = {
    name: "Assad",
    age: 23,
    salary: 55000
}
type c = Employee | Manger;





// enum datatypes Allowed us to definea a set of named constant
enum Fruits {
    apple = "Apple",
    banaan = "Banana",
    mango = "mango",
    peach = "peach"
}
const fruit: Fruits = Fruits.peach;
console.log(fruit)


// type inheritence
// type inheritence means creating a new type based on existing one 
//  in interface we used extends the existing interface
// in types we used & intersection to add new keys or exxtend 

// some time instead of fully extends a type/interface we partially extends it
type PersonType = {
    name: string;
    age: number;
    email: string;
};
//Partial----->> extend anything instead of fully exxtended an interface/types
type PersonType2 = Partial<PersonType>
const persontype: PersonType2 = { age: 56 }
console.log(persontype)


// here we pick a specific field
type p3 = Pick<PersonType, "age">

//Omit--->remove a part and other include
type Person3 = Omit<PersonType, "age">
const p2: Person3 = { name: "Assad", email: "njkdnf" }
p2.name = "assad"

//readonly
type read = Readonly<PersonType>
const r1: read = { name: "as", email: "nkrfj1nfjrn", age: 34, }
 
// union
type Id = number | string;

let id: Id;
id = 45;
id = "ndjeknfc";
// tuples
type tuples = [name: string, age: number]

const students: tuples = ["a", 44]



//Pick, Partial, Omit in TypeScript with simple examples. These are utility types that help manipulate existing types without rewriting them.

type User = {
    name: string,
    age: number,
    experience: string
}
// when you want to updated object partially
const s1: Partial<User> = { name: "Assad" }  // makes all properties optional
console.log(s1)


//select only certain  properties from object
// here we select onlu name and age from object
type s2 = Pick<User, "name" | "age">
const s3: s2 = { name: "ali", age: 40 }

// remove a key from object
type userWithoutage = Omit<User, "age">
const s4: userWithoutage = { name: "assad", experience: "34-years" }


//enum 
enum Speed {
    slow,
    moderate,
    high
}


// functions
const add = (a: number, b: number): number => {
    return a + b;
}

const result = add(4, 7);

// optional parameter

const displayinfo = (name: string, age: number, experience?: string): void => {
    console.log(`Student info name: ${name} experrience:${experience}`)
}

displayinfo("assad", 14);
displayinfo("assad", 14, "50");

// default parameter

const defaultparams = (a: number, b: number = 3): void => {
    console.log('default paramete')
}
defaultparams(5)

const takearray = (...rest: number[]): void => {
    const result: number[] = rest.map(x => x * 2);
    console.log(result)
}

//function overloading

function combine(a: number, b: number): number;
function combine(a: string, b: string): string;

function combine(a: any, b: any): any {
    return a + b;
}


//Generics --> makes function reuseable like function argument takes  generic value and
// return generic type

 const genericfn=<T>(value:T)=>{
return value;
 }

 const results=genericfn([1,2,3,4,5])
 const result2=genericfn(['a,b,c,d'])
 const result3=genericfn(4)

// classes are the blueprint of objects and objects are instance of classes


class Student {
   public name: string
    public age: number;
     private address: string
     protected experience: number
    constructor(a: string, b: number, c: string, d: number) {
        this.name = a;
        this.age = b;
        this.address = c;
        this.experience = d;
    }

   public displayinfo():void {
        console.log(`Name :${this.name} age:${this.age} address :${this.address} experience:${this.experience}`)

    }
    
}

// inheritence
class Studen2 extends Student{

    salary:string;
    constructor(a: string, b: number, c: string, d: number,salary:string)
    {
super(a,b,c,d)
this.salary=salary;
 

}
public displayinfo(): void {
     console.log(`Name :${this.name} age:${this.age} address :${this.address} experience:${this.experience}`)
}
    }

const st1=new Student("a",1,'ww',4)
st1.name='ahmed';
 
 st1.age=12
 
st1.displayinfo();



