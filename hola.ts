// functions

// function saludar(name: string) {
//   console.log('hola ${name}')
// }




// const sayHiFromFunction = (fn: (name: string) => void) => {
//    fn('juan')
// }

// const sayHi = (name: string) => {
//    console.log(`hola ${name}`)
// }

// sayHiFromFunction(sayHi)



// Tipar las arroiw functions


// const sumar = (a: number, b: number): number => {
//   return a + b
// }

// const restar: (a: number, b: number) => number = (a,b) => {
//   return a - b
// }



// never


// function throwError(message: string): never {
//   throw new Error(message)
// }


//function logMessage (message: string): void {
//  console.log(message)
  // throw new Error('error')


  // return implicito <------ te da igual --> void ---> no devuelve nada
// }


//inferencia funciones anonimas segun el contexto


//  const avengers =['thor', 'ironman', 'spiderman']

//  avengers.forEach(function (avenger) {   
//    console.log(avenger.toUpperCase())
//  })

//objetos


//type alias

//  type Hero = {
//    name: string,
//    age: number
//  }

//  let hero: Hero = { 
//    name: 'thor',
//    age: 1500
//  };

//  function createHero (hero: Hero): Hero {
//    const { name, age } = hero
//    return { 
//      name, age
//    }
//  }

//  const thor = createHero({ name: 'thor', age: 1500 })


// optional properties

//  type HeroId = '${string}-${number}-${string}-${number}-${string}'
 
//   type Hero = {
//     readonly id?: string,
//     name: string,
//     age: number
//     isActive?: boolean
//   }

//   let hero: Hero = { 
//     name: 'thor',
//     age: 1500
//   };

//   function createHero (hero: Hero): Hero {   
//     const { name, age } = hero
//     return { 
//       id: crypto.randomUUID(), 
//       name, 
//       age, 
//       isActive: true 
//     }
//   }

//   const thor = Object.freeze(createHero({ name: 'thor', age: 1500 }))


  // union types

//  type HeroId = '${string}-${number}-${string}-${number}-${string}'
// type HeroPowerScale = 'local' | 'planetary' | 'galactic' | 'universal' | 'multiversal'

  
// type Hero = {
//    readonly id?: string,
//    name: string,
//    age: number
//    isActive?: boolean
//    powerScale?: HeroPowerScale
//  }

//  let hero: Hero = { 
//    name: 'thor',
//    age: 1500
//  };

//  function createHero (hero: Hero): Hero {   
//    const { name, age } = hero
//    return { 
//      id: crypto.randomUUID(), 
//      name, 
//      age, 
//      isActive: true 
//   }
//  }

//  const thor = Object.freeze(createHero({ name: 'thor', age: 1500 }))
//  thor.powerScale = 'universal'

  // intersection types
   
//    type HeroId = '${string}-${number}-${string}-${number}-${string}'
//   type HeroPowerScale = 'local' | 'planetary' | 'galactic' | 'universal' | 'multiversal'

//   type HeroBasicInfo = {
//      name: string,
//      age: number
//    }

  
//   type HeroProperties = {
//      readonly id?: string,
//      isActive?: boolean
//      powerScale?: HeroPowerScale
//    }

//    type Hero = HeroBasicInfo & HeroProperties

//    let hero: Hero = { 
//      name: 'thor',
//      age: 1500
//    };

//    function createHero (input: HeroBasicInfo): Hero {   
//      const { name, age } = hero
//      return { 
//        id: crypto.randomUUID(), 
//        name, 
//        age, 
//        isActive: true 
//      }
//    }

//    const thor = createHero({ name: 'thor', age: 1500 })
//    thor.powerScale = 'universal'


// type Indexing

//  type HeroProperties = {
//    isActive: boolean
//    address: {
//      planet: string
//      city: string
//    }
//  }

//  const addressHero: HeroProperties['address'] = {
//    planet: 'asgard',
//    city: 'valhalla'
//  }
  

// type from value

//  const address = {
//    planet: ' earth',
//    city: 'Madrid'
//  }

//  type Address = typeof address

//  const addressTwitch: Address = {
//    planet: 'Mars',
//    city: 'Madrid'
//  }


// type from function return

//  function createAddress() {
//    return {
//      planet: 'Tierra',
//      city: 'Madrid'
//    }
//  }

// Arrays

//  const languages: (string | number) [] = []

//  languages.push('JavaSvript')
//  languages.push(1234)


//      type HeroId = '${string}-${number}-${string}-${number}-${string}'
//    type HeroPowerScale = 'local' | 'planetary' | 'galactic' | 'universal' | 'multiversal'

//     type HeroBasicInfo = {
//       id?: number,
//       name: string,
//        age: number,
//      }

//  const heros: HeroBasicInfo[] = []

/*


[ 'x', 'o', 'x'  ], // <-- sring []
[ 'o', 'x', 'o' ], // <-- sring []
[ 'x', '',  'o' ]  // <-- sring []


*/

//  type CellValue = 'x' | 'o' | ''
//  type GameBoard = [
//    [CellValue, CellValue, CellValue],
//    [CellValue, CellValue, CellValue],
//    [CellValue, CellValue, CellValue]
//  ]

//  const gameBoard: GameBoard = [
//    ['x', 'o', 'x'],
//    ['o', 'x', 'o'],
//    ['x', '', 'o']
//  ]

// tuples


// type RGB = [number, number, number]

// const rgb: RGB = [255, 0, 255]

// ## Enums

const enum ERROR_TYPES {
 NOT_FOUND = 'notfound',
 UNAUTHORIZED = 'unauthorized',
 FORBIDDEN = 'forbidden'
}

function mostrarMensaje (tipoDeError : ERROR_TYPES) {
  if (tipoDeError === ERROR_TYPES.NOT_FOUND) {
    console.log('No se encuentra el recurso')
  } else if (tipoDeError === ERROR_TYPES.UNAUTHORIZED) {
    console.log('No tienes permisos para acceder')
  } else if (tipoDeError === ERROR_TYPES.FORBIDDEN) {
    console.log('No tienes permisos para acceder')
  }
}


