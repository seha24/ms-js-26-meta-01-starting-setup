/*
// Library Land
// const uid = Symbol('uid');
const uid = Symbol();

console.log(uid);

const user = {
  // id: 'p1',
  [uid]: 'p1',
  name: 'John',
  age: 30,
};

user[uid] = 'p3';

// App Land => Using the library
user.id = 'p2'; // Insure that this should not be possible!

console.log(user[Symbol('uid')]);

console.log(Symbol('uid') === Symbol('uid'));

console.log(user);

*/

//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//---------------------------------------- 003 Well-known Symbols

/*
// Library Land
// const uid = Symbol('uid');
// const uid = Symbol();
const id = Symbol();

console.log(id);

const user = {
  id: 'p1',
  [id]: 'p1',
  name: 'John',
  age: 30,
  [Symbol.toStringTag]: 'user',
};

user[id] = 'p3';

// App Land => Using the library
user.id = 'p2'; // Insure that this should not be possible!

console.log(user[Symbol('uid')]);

console.log(Symbol('uid') === Symbol('uid'));

console.log(user.toString());

// Correcting the Tag update:
user[Symbol.toStringTag] = 'Person';
console.log(user.toString()); // "[object Person]"

const symbols = Object.getOwnPropertySymbols(user);
console.log(user[symbols[0]]); // 'p3'
*/

//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//---------------------------------------- 004 Understanding Iterators

//-------1: Iterator
/*
const company = {
  curEmployee: 0,
  employees: ['john', 'Jack', 'Rick'],

  next() {
    if (this.curEmployee >= this.employees.length) {
      return { value: this.employees, done: true };
    }
    const returnValue = { value: this.employees[this.curEmployee], done: false };
    this.curEmployee++;
    return returnValue;
  },
};

console.log(company.next());
console.log(company.next());
console.log(company.next());
console.log(company.next());
console.log(company.next());
console.log(company.next());
*/

//-------2: Iterator
/*
const company = {
  curEmployee: 0,
  employees: ['john', 'Jack', 'Rick'],

  next() {
    if (this.curEmployee >= this.employees.length) {
      return { value: this.employees, done: true };
    }
    const returnValue = { value: this.employees[this.curEmployee], done: false };
    this.curEmployee++;
    return returnValue;
  },
};

let employee = company.next();

while (!employee.done) {
  console.log(employee.value);
  employee = company.next();
}
*/

//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//---------------------------------------- 005 Generators & Iterable Objects

//-------0
/*
const company = {
  // curEmployee: 0,
  employees: ['john', 'Jack', 'Rick'],

  // next() {
  //   if (this.curEmployee >= this.employees.length) {
  //     return { value: this.employees, done: true };
  //   }
  //   const returnValue = { value: this.employees[this.curEmployee], done: false };
  //   this.curEmployee++;
  //   return returnValue;
  // },

  [Symbol.iterator]: function* employeeGenerator() {
    // let employee = company.next();
    // while (!employee.done) {
    //   yield employee.value;
    //   employee = company.next();
    // }

    let currentEmployee = 0;
    while (currentEmployee < this.employees.length) {
      yield this.employees[currentEmployee];
      currentEmployee++;
    }
  },
};

for (const employee of company) {
  console.log(employee);
}

// const it = company.getEmployee();
// console.log(it.next());
// console.log(it.next());
// console.log(it.next());
// console.log(it.next());
*/

/*
//1--------
console.log('------------------------ 1 ------------------------');

const company1 = {
  employees: ['john', 'Jack', 'Rick'],

  getEmployee: function* employeeGenerator() {
    let currentEmployee = 0;
    while (currentEmployee < this.employees.length) {
      yield this.employees[currentEmployee];
    }
  },
};

console.log(company1.getEmployee().next());
console.log(company1.getEmployee().next());
console.log(company1.getEmployee().next());

//2--------
console.log('------------------------ 2 ------------------------');

const company2 = {
  employees: ['john', 'Jack', 'Rick'],
  getEmployee: function* employeeGenerator() {
    let currentEmployee = 0;
    while (currentEmployee < this.employees.length) {
      yield this.employees[currentEmployee];
      currentEmployee++;
    }
  },
};
const it2 = company2.getEmployee();
console.log(it2.next());
console.log(it2.next());
console.log(it2.next());
console.log(it2.next());
console.log(it2.next());

//3--------
console.log('------------------------ 3 ------------------------');
const company3 = {
  employees: ['john', 'Jack', 'Rick'],

  [Symbol.iterator]: function* employeeGenerator() {
    let currentEmployee = 0;
    while (currentEmployee < this.employees.length) {
      yield this.employees[currentEmployee];
      currentEmployee++;
    }
  },
};

for (const employee of company3) {
  console.log(employee);
}
console.log([...company3]);
*/

//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//---------------------------------------- 006 Generators Summary & Built-in Iterables Examples

/*
const company4 = {
  employees: ['john', 'Jack', 'Rick'],
  [Symbol.iterator]: function* employeeGenerator() {
    let currentEmployee = 0;
    while (currentEmployee < this.employees.length) {
      yield this.employees[currentEmployee];
      currentEmployee++;
    }
  },
};

for (const employee of company4) {
  console.log(employee);
}

const persons = ['Sayid', 'claire', 'Boone', 'Jin'];
console.log(persons);
*/

//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//---------------------------------------- 007 The Reflect API
/*
//1--------
const course1 = {
  title: 'JavaScript - The complete guide ',
};

Reflect.setPrototypeOf(course1, {
  toString() {
    return this.title;
  },
});
console.log(course1.toString());

//2--------
const course2 = {
  title: 'JavaScript - The complete guide ',
};

Reflect.setPrototypeOf(course2, {
  toString() {
    return this.title;
  },
});
console.log(course2.toString());

// Object.setPrototypeOf();

//---Diff
Reflect.deleteProperty(course2, 'title'); //now

// Object.deleteProperty(course, 'title'); //there is no deleteProperty method in Object
// delete course.title; //before
console.log(course2.toString());
*/

//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//---------------------------------------- 008 The Proxy API and a First Trap
/*
//0--------
const course = {
  title: 'JavaScript - The complete guide ',
};

// New Object
const courseHandler = {
  get(obj, propertyName) {
    console.log(propertyName);

    if (propertyName === 'length') {
      return 0;
    }
    return obj[propertyName] || 'NOT FOUND!';
  },
};

const pCourse = new Proxy(course, courseHandler);
console.log(pCourse.title, pCourse.rating, pCourse.length);
console.log(course, pCourse);
*/

//1--------
/*
const course1 = {
  title: 'JavaScript - The complete guide ',
  };
  
  // New Object
  const courseHandler1 = {
    get(obj, propertyName) {
      console.log(propertyName);
      return obj[propertyName];
      },
      };
      
      const pCourse1 = new Proxy(course1, courseHandler1);
      console.log(pCourse1.title);
      console.log(course1, pCourse1);
*/

//2--------
/*
const course2 = {
  title: 'JavaScript - The complete guide ',
};

// New Object
const courseHandler2 = {
  get(obj, propertyName) {
    console.log(propertyName);

    if (propertyName === 'length') {
      return 0;
    }
    return obj[propertyName] || 'NOT FOUND!';
  },
};

const pCourse2 = new Proxy(course2, courseHandler2);
console.log(pCourse2.title, pCourse2.rating, pCourse2.length);
console.log(course2, 2);
*/

//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------
//---------------------------------------- 009 Working with Proxy Traps

//0--------
const course = {
  title: 'JavaScript - The complete guide ',
};

// New Object
const courseHandler = {
  get(obj, propertyName) {
    console.log(propertyName);

    if (propertyName === 'length') {
      return 0;
    }
    return obj[propertyName] || 'NOT FOUND!';
  },

  set(obj, propertyName, newValue) {
    console.log('Sending Data to Server...');

    if (propertyName === 'length') {
      return;
    }

    obj[propertyName] = newValue;
  },
};

const pCourse = new Proxy(course, courseHandler);

pCourse.rating = 5;
pCourse.length = 20;
console.log(pCourse.title, pCourse.rating, pCourse.length);
// console.log(course, pCourse);
