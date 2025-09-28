// type TFn = (data?: unknown) => void

// interface CacheProps {
//     [key: string]: Array<TFn>
// }

// class Observer {
//     private caches: CacheProps = {};

//     on(eventName: string, fn: TFn) {
//         this.caches[eventName] = this.caches[eventName] || [];
//         this.caches[eventName].push(fn);
//     }

//     emit(eventName: string, data?: unknown) {
//         if (this.caches[eventName]) {
//             this.caches[eventName].forEach((fn: TFn) => fn(data))
//         }
//     }

//     off(eventName: string, fn?: TFn) {
//         if (this.caches[eventName]) {
//             const newCaches = fn ? this.caches[eventName].filter(e => e !== fn) : [];
//             this.caches[eventName] = newCaches;
//         }
//     }
// }


// class Observer {

//     private caches = {};

//     on(key, fn) {
//         this.caches[key] = this.caches[key] || [];
//         this.caches[key].push(fn);
//     }

//     emit(key, data) {
//         if (this.caches[key]) {
//             this.caches[key].forEach(fn => fn(data));
//         }
//     }

//     off(key, fn) {
//         if (this.caches[key]) {
//             const newCaches = fn ? this.caches[key].filter(e => e !== fn) : [];
//             this.caches[key] = newCaches;
//         }
//     }
// }


let observer_ids = 0;
let observed_ids = 0;

class Observer {
    private id = observer_ids++;

    update(ob) {
        console.log("观察者" + this.id + `-检测到被观察者${ob.id}变化`);
    }
}

class Observed {

    private observers = [] as any;

    addObserver(observer) {
        this.observers.push(observer);
    }


    removeObserver(observer) {
        this.observers = this.observers.filter(o => {
            return o.is !== observer.id;
        })
    }

    notify(ob) {
        this.observers.forEach(observer => {
            observer.update(ob);
        })
    }
}


let mObserved = new Observed();
let mObserver1 = new Observer();
let mObserver2 = new Observer();


mObserved.addObserver(mObserver1);
mObserved.addObserver(mObserver2);

mObserved.notify(1)

// let n = 10
// function f1() {
//     n++
//     console.log('1', n)
//     function f2() {
//         function f3() {
//             n++
//             console.log('2', n)
//         }
//         let n = 20
//         f3()
//         n++
//         console.log('3', n)
//     }
//     f2()
//     n++
//     console.log('2', n)
// }
// f1()
// console.log('n', n)

const obj = {
    f1() {
        const fn = () => {
            console.log('this1', this)
        }
        fn()
        fn.call(window)
    },
    f2: () => {
        function fn() {
            console.log('this2', this)
        }
        fn()
        fn.call(this)
    },
}


obj.f1();
obj.f2()
