class HashMap {
  constructor(capacity = 16) {
    this.loadFactor = 0.75;
    this.capacity = capacity;
    this.buckets = new Array(capacity);
    this._size = 0;
  }

  checkLoad() {
    if (this._size / this.capacity > this.loadFactor) {
      return this.resize(this.capacity * 2);
    }
  }

  resize(newCapacity) {
    const oldBuckets = this.buckets;

    this.capacity = newCapacity;
    this.buckets = new Array(newCapacity);
    this._size = 0;

    for (let i = 0; i < oldBuckets.length; i++) {
      const bucket = oldBuckets[i];

      if (bucket !== undefined) {
        for (const entry of bucket) {
          this.set(entry[0], entry[1]);
        }
      }
    }
  }

  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  set(key, value) {
    const index = this.hash(key);
    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    } else if (this.buckets[index] === undefined) {
      this.buckets[index] = [[key, value]];
    }

    for (entry of this.buckets[index]) {
      if (entry[0] === key) {
        entry[1] = value;
        return;
      }
    }

    this.buckets[index].push([key, value]);
    this._size++;
    this.checkLoad();
  }

  get(key) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    if (this.buckets[index] === undefined) {
      return null;
    }

    for (values of this.buckets[index]) {
      if (values[0] === key) {
        return values[1];
      }
    }

    return null;
  }

  has(key) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    for (values of this.buckets[index]) {
      if (values[0] === key) {
        return true;
      }
    }

    return false;
  }

  remove(key) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    const bucket = this.buckets[index];

    if (bucket === undefined) {
      return false;
    }

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket[i][0].splice(i, 1);
        this._size--;
        return true;
      }
    }

    return;
  }
  clear() {
    this.buckets = new Array(this.capacity);
    return;
  }
  keys() {
    let results = [];
    for (let i = 0; i < this.buckets.length; i++) {
      if (this.buckets[i] === undefined) {
        continue;
      }

      for (const entry of this.buckets[i]) {
        results.push(entry[0]);
      }
    }
  }
  values() {
    let results = [];
    for (let i = 0; i < this.buckets.length; i++) {
      if (this.buckets[i] === undefined) {
        continue;
      }

      for (const entry of this.buckets[i]) {
        results.push(entry[1]);
      }
    }
  }
  entries() {
    let results = [];
    for (let i = 0; i < this.buckets.length; i++) {
      if (this.buckets[i] === undefined) {
        continue;
      }

      for (const entry of this.buckets[i]) {
        results.push(entry);
      }
    }
  }
}

export default HashMap;
