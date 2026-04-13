class SortStrategy {
    sort(array) {
        throw new Error("Method 'sort()' must be implemented");
    }
}

class BubbleSort extends SortStrategy {
    sort(array) {
        let arr = [...array];
        let n = arr.length;
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                }
            }
        }
        return arr;
    }
}

class QuickSort extends SortStrategy {
    sort(array) {
        if (array.length <= 1) return array;
        const pivot = array[0];
        const left = array.slice(1).filter(x => x <= pivot);
        const right = array.slice(1).filter(x => x > pivot);
        return [...this.sort(left), pivot, ...this.sort(right)];
    }
}

class SelectionSort extends SortStrategy {
    sort(array) {
        let arr = [...array];
        for (let i = 0; i < arr.length; i++) {
            let minIndex = i;
            for (let j = i + 1; j < arr.length; j++) {
                if (arr[j] < arr[minIndex]) {
                    minIndex = j;
                }
            }
            [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
        }
        return arr;
    }
}

class Sorter {
    constructor(strategy) {
        this.strategy = strategy;
    }
    setStrategy(strategy) {
        this.strategy = strategy;
    }
    sort(array) {
        return this.strategy.sort(array);
    }
}

const myNumbers = [42, 15, 8, 99, 23, 4, 16, 42];
console.log("Початковий масив:", myNumbers);

const sorter = new Sorter(new BubbleSort());
console.log("Сортування бульбашкою (Bubble):", sorter.sort(myNumbers));
sorter.setStrategy(new QuickSort());
console.log("Сортування швидке (Quick):", sorter.sort(myNumbers));
sorter.setStrategy(new SelectionSort());
console.log("Сортування вибором (Selection):", sorter.sort(myNumbers));