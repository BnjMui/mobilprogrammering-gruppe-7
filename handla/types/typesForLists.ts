
export interface Product{
    id: string,
    name: string,
    quantity: number,
    price?: number,
    onList: boolean

}

export interface Shoppinglist{
    id: string,
    name: string
    products: Product[]
}