// with generics

class Builder<T>{
    private instance = {} as T;
    set<K extends keyof T>(key: K, value:T[K]):this{
        this.instance[key] = value;
        return this;
    }
    build():T{
        return this.instance;
    }

}

type Product = {
    title: string;
    price: number;
}

const product = new Builder<Product>()
.set("title", "book")
.set("price", 100)
.build();

//generic builder pattern - resuseablee!