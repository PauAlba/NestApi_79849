export interface Car {
    id: number;
    name: string;
    model: number;
}

export interface CreateCar {
    name: string;
    model: number;
}

export interface UpdateCar {
    name?: string;
    model?: number;
}